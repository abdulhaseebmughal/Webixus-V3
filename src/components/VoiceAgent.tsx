"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "@/components/i18n/LangProvider";
import { X } from "@/components/icons";
import { VOICE_EVENT } from "@/lib/voice";

/**
 * Talk to our AI: a live voice call with the Webixus agent on Cartesia. Its words and rules live in the Cartesia
 * dashboard (copy in docs/voice-agent).
 *
 * Nothing loads until a visitor taps Talk to AI (the navbar calls openVoice from src/lib/voice.ts). Then the browser
 * asks for the microphone, /api/voice opens a call and returns a short lived token, and one WebSocket carries
 * 24 kHz PCM audio both ways. The agent can be interrupted: Cartesia sends audio_output_clear and the queued audio stops.
 * Protocol: https://docs.cartesia.ai/api-reference/agents/agent-websocket
 *
 * Mounted by src/app/layout.tsx only when CARTESIA_API_KEY and CARTESIA_AGENT_ID are set.
 */

/** Keep in step with CARTESIA_VERSION in src/app/api/voice/route.ts */
const VERSION = "2026-08-14";
/** One sample rate both ways: the microphone is sent at it and the agent answers at it */
const RATE = 24000;
/** 40 ms of audio per message (Cartesia asks for 20 to 100 ms) */
const CHUNK = 960;
/** A call ends by itself after five minutes */
const MAX_MS = 5 * 60_000;

type Phase = "idle" | "connecting" | "listening" | "speaking" | "ended" | "error";
type Problem = "mic" | "busy" | "off";
type Line = { role: "user" | "assistant"; turn: number; text: string };
type Msg = { type?: string; audio?: string; text?: string; role?: string; turn?: number; fatal?: boolean; ignored?: boolean };
type Call = {
  ctx: AudioContext;
  stream?: MediaStream;
  mic?: AudioWorkletNode;
  ws?: WebSocket;
  /** When the queued agent audio runs out, on the AudioContext clock */
  next: number;
  sources: Set<AudioBufferSourceNode>;
  timers: number[];
};

const PROBLEMS: Record<Problem, string> = {
  mic: "Please allow the microphone to talk with our AI.",
  busy: "Too many calls right now. Please try again in a few minutes.",
  off: "Voice is not available right now. Please try again later.",
};

/**
 * Runs on the audio thread: averages the microphone down to RATE, turns it into 16 bit PCM and posts one CHUNK at a
 * time. A message of true or false mutes or unmutes it (muted sends silence, so the call stays open).
 */
const WORKLET = `
class WxMic extends AudioWorkletProcessor {
  constructor() {
    super();
    this.step = sampleRate / ${RATE};
    this.t = 0; this.acc = 0; this.cnt = 0; this.n = 0; this.mute = false;
    this.out = new Int16Array(${CHUNK});
    this.port.onmessage = (e) => { this.mute = e.data === true; };
  }
  process(inputs) {
    const ch = inputs[0] && inputs[0][0];
    if (!ch) return true;
    for (let i = 0; i < ch.length; i++) {
      this.acc += ch[i]; this.cnt++; this.t += 1;
      if (this.t < this.step) continue;
      this.t -= this.step;
      let s = this.mute ? 0 : this.acc / this.cnt;
      s = s < -1 ? -1 : s > 1 ? 1 : s;
      this.out[this.n++] = s < 0 ? s * 32768 : s * 32767;
      this.acc = 0; this.cnt = 0;
      if (this.n === this.out.length) {
        this.port.postMessage(this.out.buffer, [this.out.buffer]);
        this.out = new Int16Array(${CHUNK}); this.n = 0;
      }
    }
    return true;
  }
}
registerProcessor("wx-mic", WxMic);
`;

function toB64(buf: ArrayBuffer) {
  const bytes = new Uint8Array(buf);
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

/** Base64 16 bit little endian PCM to samples between -1 and 1 */
function fromB64(b64: string) {
  const s = atob(b64);
  const out = new Float32Array(s.length >> 1);
  for (let i = 0; i < out.length; i++) {
    const v = s.charCodeAt(2 * i) | (s.charCodeAt(2 * i + 1) << 8);
    out[i] = (v >= 0x8000 ? v - 0x10000 : v) / 32768;
  }
  return out;
}

/** Queues a piece of agent audio right after the previous one */
function play(c: Call, b64: string) {
  const data = fromB64(b64);
  if (!data.length) return;
  const buf = c.ctx.createBuffer(1, data.length, RATE);
  buf.copyToChannel(data, 0);
  const src = c.ctx.createBufferSource();
  src.buffer = buf;
  src.connect(c.ctx.destination);
  const at = Math.max(c.next, c.ctx.currentTime + 0.04);
  src.start(at);
  c.next = at + buf.duration;
  c.sources.add(src);
  src.onended = () => c.sources.delete(src);
}

/** The visitor talked over the agent: drop everything still queued */
function hush(c: Call) {
  c.sources.forEach((s) => {
    try {
      s.stop();
    } catch {}
  });
  c.sources.clear();
  c.next = 0;
}

function teardown(c: Call) {
  c.timers.forEach((t) => clearTimeout(t));
  hush(c);
  if (c.mic) c.mic.port.onmessage = null;
  c.stream?.getTracks().forEach((t) => t.stop());
  if (c.ws) {
    c.ws.onclose = c.ws.onmessage = null;
    if (c.ws.readyState <= WebSocket.OPEN) c.ws.close(1000, "session completed");
  }
  c.ctx.close().catch(() => {});
}

export default function VoiceAgent() {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [problem, setProblem] = useState<Problem | null>(null);
  const [muted, setMuted] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const call = useRef<Call | null>(null);
  const orb = useRef<HTMLSpanElement>(null);
  const log = useRef<HTMLDivElement>(null);

  const stop = useCallback((next: Phase) => {
    const c = call.current;
    call.current = null;
    if (c) teardown(c);
    orb.current?.style.setProperty("--lvl", "0");
    setPhase(next);
  }, []);

  /** Live captions: the agent's words arrive piece by piece, the visitor's words when their turn ends */
  const say = useCallback((role: Line["role"], turn: number, text: string, piece: boolean) => {
    setLines((ls) => {
      const i = ls.findIndex((l) => l.role === role && l.turn === turn);
      if (i === -1) return [...ls, { role, turn, text }].slice(-6);
      const copy = ls.slice();
      copy[i] = { role, turn, text: piece ? copy[i].text + text : text };
      return copy;
    });
  }, []);

  const start = useCallback(async () => {
    if (call.current) return;
    setProblem(null);
    setLines([]);
    setMuted(false);
    setPhase("connecting");
    let c: Call | null = null;
    try {
      // Made inside the tap, so the browser lets it play sound
      const ctx = new AudioContext();
      c = { ctx, next: 0, sources: new Set(), timers: [] };
      call.current = c;
      if (!ctx.audioWorklet || ctx.sampleRate < RATE || !navigator.mediaDevices?.getUserMedia) throw new Error("off");

      try {
        c.stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 },
        });
      } catch {
        throw new Error("mic");
      }
      if (call.current !== c) return teardown(c);

      const res = await fetch("/api/voice", { method: "POST" });
      if (!res.ok) throw new Error(res.status === 429 ? "busy" : "off");
      const { url, token } = (await res.json()) as { url: string; token: string };
      if (call.current !== c) return teardown(c);

      await ctx.resume();
      const workletUrl = URL.createObjectURL(new Blob([WORKLET], { type: "text/javascript" }));
      try {
        await ctx.audioWorklet.addModule(workletUrl);
      } finally {
        URL.revokeObjectURL(workletUrl);
      }
      if (call.current !== c) return teardown(c);

      const mic = new AudioWorkletNode(ctx, "wx-mic");
      ctx.createMediaStreamSource(c.stream).connect(mic);
      // A silent path to the speakers keeps the worklet running in every browser
      const sink = ctx.createGain();
      sink.gain.value = 0;
      mic.connect(sink).connect(ctx.destination);
      c.mic = mic;

      const address = new URL(url);
      address.searchParams.set("cartesia_version", VERSION);
      address.searchParams.set("access_token", token);
      const ws = new WebSocket(address);
      c.ws = ws;
      const live = c;
      let ready = false;

      ws.onopen = () =>
        ws.send(JSON.stringify({ type: "session_create", audio: { input_format: `pcm_${RATE}`, continuous_input: true } }));

      mic.port.onmessage = (e: MessageEvent<ArrayBuffer>) => {
        const pcm = new Int16Array(e.data);
        let sum = 0;
        for (let i = 0; i < pcm.length; i += 4) sum += pcm[i] * pcm[i];
        orb.current?.style.setProperty("--lvl", Math.min(1, (Math.sqrt(sum / (pcm.length / 4)) / 32768) * 5).toFixed(2));
        if (ready && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ type: "audio_input", audio: toB64(e.data) }));
      };

      ws.onmessage = (e) => {
        if (typeof e.data !== "string") return;
        let m: Msg;
        try {
          m = JSON.parse(e.data) as Msg;
        } catch {
          return;
        }
        switch (m.type) {
          case "session_ready":
            ready = true;
            setPhase("listening");
            break;
          case "audio_output":
            if (m.audio) play(live, m.audio);
            break;
          case "audio_output_clear":
            hush(live);
            break;
          case "turn_output_text_delta":
            if (m.text) say("assistant", m.turn ?? 0, m.text, true);
            break;
          case "turn_ended":
            if (m.text?.trim() && !m.ignored) say(m.role === "user" ? "user" : "assistant", m.turn ?? 0, m.text, false);
            break;
          case "error":
            if (m.fatal) {
              setProblem("off");
              stop("error");
            }
            break;
        }
      };

      // The agent hung up, or the line dropped. Before session_ready it never started.
      ws.onclose = () => {
        if (call.current !== live) return;
        if (!ready) setProblem("off");
        stop(ready ? "ended" : "error");
      };

      live.timers.push(window.setTimeout(() => call.current === live && stop("ended"), MAX_MS));
      live.timers.push(
        window.setInterval(() => {
          if (ready) setPhase(live.next > ctx.currentTime + 0.05 ? "speaking" : "listening");
        }, 150),
      );
    } catch (err) {
      const kind = err instanceof Error && (err.message === "mic" || err.message === "busy") ? err.message : "off";
      if (c && call.current !== c) return teardown(c);
      setProblem(kind);
      stop("error");
    }
  }, [say, stop]);

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      void start();
    };
    window.addEventListener(VOICE_EVENT, onOpen);
    return () => {
      window.removeEventListener(VOICE_EVENT, onOpen);
      const c = call.current;
      call.current = null;
      if (c) teardown(c);
    };
  }, [start]);

  // Keep the newest caption in view
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [lines]);

  if (!open) return null;

  const live = phase === "connecting" || phase === "listening" || phase === "speaking";
  const status = problem
    ? ""
    : phase === "connecting"
      ? "Connecting"
      : phase === "speaking"
        ? "Speaking"
        : phase === "listening"
          ? muted
            ? "Muted"
            : "Listening"
          : "Call ended";

  const close = () => {
    stop("idle");
    setOpen(false);
  };
  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    call.current?.mic?.port.postMessage(next);
    if (next) orb.current?.style.setProperty("--lvl", "0");
  };

  return (
    <section aria-label="Voice call with our AI" className="fixed inset-x-3 bottom-3 z-[110] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[380px]">
      <div className="voice-in rounded-[24px] border border-black/10 bg-white p-5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.35)]">
        <div className="flex items-center gap-3">
          <span ref={orb} aria-hidden className={`voice-orb bg-lime ${phase}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
            </svg>
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[17px] font-semibold leading-tight">Talk to our AI</p>
            <p aria-live="polite" className="mt-0.5 text-[14px] text-black/55">
              {status}
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="flex size-9 shrink-0 items-center justify-center rounded-full border border-black/15 transition-opacity hover:opacity-60"
          >
            <X size={16} />
          </button>
        </div>

        {lines.length > 0 && (
          <div ref={log} data-no-i18n className="mt-4 max-h-[150px] space-y-2 overflow-y-auto text-[15px] leading-snug">
            {lines.map((l) => (
              <p key={`${l.role}${l.turn}`} className={l.role === "user" ? "text-black/45" : "text-black"}>
                {l.text.trim()}
              </p>
            ))}
          </div>
        )}

        {problem && (
          <p role="alert" className="mt-4 text-[15px] leading-snug">
            {PROBLEMS[problem]}
          </p>
        )}

        <p className="mt-4 text-[13px] leading-snug text-black/50">
          <span>You are talking to an AI. Your first real call is with Abdul.</span>
          {lang === "sv" && <span> Our AI speaks English for now.</span>}
        </p>

        <div className="mt-4 flex gap-2">
          {live ? (
            <>
              <button
                type="button"
                onClick={toggleMute}
                aria-pressed={muted}
                disabled={phase === "connecting"}
                className="h-[44px] flex-1 rounded-[80px] border border-black/20 text-[15px] font-semibold transition-opacity hover:opacity-70 disabled:opacity-40"
              >
                {muted ? "Unmute" : "Mute"}
              </button>
              <button
                type="button"
                onClick={() => stop("ended")}
                className="h-[44px] flex-1 rounded-[80px] bg-black text-[15px] font-semibold text-white transition-opacity hover:opacity-80"
              >
                End call
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => void start()}
                className="btn-hover h-[44px] flex-1 rounded-[80px] bg-lime text-[15px] font-semibold"
              >
                Talk again
              </button>
              <button
                type="button"
                onClick={close}
                className="h-[44px] flex-1 rounded-[80px] border border-black/20 text-[15px] font-semibold transition-opacity hover:opacity-70"
              >
                Close
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
