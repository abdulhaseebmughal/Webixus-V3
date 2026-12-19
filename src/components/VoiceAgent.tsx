"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLang } from "@/components/i18n/LangProvider";
import { X } from "@/components/icons";
import { stopById } from "@/data/tour";
import { openGrowthCheck } from "@/lib/growth-check";
import { VOICE_EVENT, VOICE_NAME, type VoiceOpen } from "@/lib/voice";
import { isPlace, PLACES, placeBrief, type PlaceKey } from "@/lib/voice-places";
import { WALK_EVENT } from "@/lib/walkthrough";

/**
 * Webi, the Webixus voice guide: a live voice call with the Webixus agent on Cartesia. Its words and rules live in the
 * Cartesia dashboard (copy in docs/voice-agent).
 *
 * Nothing loads until a visitor taps Talk to Webi (the launcher at the bottom right, the navbar, the mobile menu or the
 * Auto Walkthrough, all through openVoice in src/lib/voice.ts). Then the browser asks for the microphone, /api/voice
 * opens a call and returns a short lived token, and one WebSocket carries 24 kHz PCM audio both ways. The agent can be
 * interrupted: Cartesia sends audio_output_clear and the queued audio stops.
 *
 * Show and tell: the agent has two client tools. show_on_site opens a place from src/lib/voice-places.ts, scrolls to
 * it and lights it up, then tells the agent what the visitor sees so it can walk them through it. open_growth_check
 * opens the Free Growth Check, and the call closes once the agent has said goodbye.
 * Protocol: https://docs.cartesia.ai/api-reference/agents/agent-websocket
 *
 * The call and the Auto Walkthrough never run together: opening one closes the other.
 * Mounted by src/app/layout.tsx only when CARTESIA_API_KEY and CARTESIA_AGENT_ID are set.
 */

/** Keep in step with CARTESIA_VERSION in src/app/api/voice/route.ts */
const VERSION = "2026-08-14";
/** One sample rate both ways: the microphone is sent at it and the agent answers at it */
const RATE = 24000;
/** 40 ms of audio per message (Cartesia asks for 20 to 100 ms) */
const CHUNK = 960;
/** A call ends by itself after eight minutes, time enough for a guided look around */
const MAX_MS = 8 * 60_000;
/** The hello bubble next to the launcher shows once per visit, after a few seconds */
const HELLO_KEY = "wx-webi-hello";
const HELLO_AFTER = 6000;

type Phase = "idle" | "connecting" | "listening" | "speaking" | "ended" | "error";
type Problem = "mic" | "busy" | "off";
type Line = { role: "user" | "assistant"; turn: number; text: string };
type Msg = {
  type?: string;
  audio?: string;
  text?: string;
  role?: string;
  turn?: number;
  fatal?: boolean;
  ignored?: boolean;
  tool_call_id?: string;
  tool_name?: string;
  parameters?: unknown;
  arguments?: unknown;
  expects_response?: boolean;
};
type Call = {
  ctx: AudioContext;
  stream?: MediaStream;
  mic?: AudioWorkletNode;
  ws?: WebSocket;
  /** When the queued agent audio runs out, on the AudioContext clock */
  next: number;
  sources: Set<AudioBufferSourceNode>;
  timers: number[];
  /** Set when the agent opened the Free Growth Check: the call closes after its goodbye */
  handoff?: number;
  spokeAfter?: boolean;
};

const PROBLEMS: Record<Problem, string> = {
  mic: "Please allow the microphone to talk with Webi.",
  busy: "Too many calls right now. Please try again in a few minutes.",
  off: "Voice is not available right now. Please try again later.",
};

/** What a first time visitor can say, shown until they speak */
const HINTS = ["Why should I pick Webixus", "Show me your results", "Which service fits me"];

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

/** The light that marks what Webi shows. The walkthrough uses the same one, and the two never run together */
function unmark() {
  document.querySelectorAll("[data-tour-active]").forEach((el) => el.removeAttribute("data-tour-active"));
}

const norm = (p: string) => p.replace(/\/$/, "") || "/";
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function MicGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
    </svg>
  );
}

export default function VoiceAgent() {
  const { lang } = useLang();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [problem, setProblem] = useState<Problem | null>(null);
  const [muted, setMuted] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [showing, setShowing] = useState<PlaceKey | null>(null);
  const [hello, setHello] = useState(false);
  const call = useRef<Call | null>(null);
  const how = useRef<VoiceOpen>({});
  const showSeq = useRef(0);
  const orb = useRef<HTMLSpanElement>(null);
  const log = useRef<HTMLDivElement>(null);

  const stop = useCallback((next: Phase) => {
    const c = call.current;
    call.current = null;
    if (c) teardown(c);
    showSeq.current++;
    unmark();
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

  /**
   * Show and tell: open the page of a place, wait for its section (a page that was just opened may still be loading),
   * bring it into view below the header and light it up. A newer show wins over one that is still waiting.
   */
  const reveal = useCallback(
    async (key: PlaceKey, live: Call) => {
      const stop = stopById(PLACES[key].stop);
      if (!stop) return false;
      const seq = ++showSeq.current;
      const current = () => call.current === live && showSeq.current === seq;
      setShowing(key);
      if (norm(window.location.pathname) !== stop.path) router.push(stop.path);
      for (let i = 0; i < 120 && current(); i++) {
        const el = norm(window.location.pathname) === stop.path ? document.querySelector<HTMLElement>(`[data-tour="${stop.section}"]`) : null;
        if (el) {
          // Let the new page settle (it scrolls to the top on arrival) before moving to the section
          await wait(i ? 250 : 0);
          if (!current()) return false;
          unmark();
          el.setAttribute("data-tour-active", "");
          const header = document.querySelector("header")?.getBoundingClientRect().height ?? 80;
          window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - header - 16), behavior: "smooth" });
          return true;
        }
        await wait(100);
      }
      return false;
    },
    [router],
  );

  /** The agent asked the page to do something. It hears back what happened, so it can talk about it */
  const runTool = useCallback(
    async (m: Msg, live: Call, ws: WebSocket) => {
      const reply = (result: string, isError = false) => {
        if (m.expects_response === false || !m.tool_call_id || ws.readyState !== WebSocket.OPEN || call.current !== live) return;
        ws.send(JSON.stringify({ type: "client_tool_result", tool_call_id: m.tool_call_id, result: result.slice(0, 16000), is_error: isError }));
      };
      let args: Record<string, unknown> = {};
      const raw = m.parameters ?? m.arguments;
      try {
        args = (typeof raw === "string" ? JSON.parse(raw) : raw ?? {}) as Record<string, unknown>;
      } catch {}

      if (m.tool_name === "show_on_site") {
        const place = args.place;
        if (!isPlace(place)) return reply(`Unknown place. Use one of: ${Object.keys(PLACES).join(", ")}.`, true);
        const ok = await reveal(place, live);
        return reply(ok ? placeBrief(place) : "That part of the site did not open on their screen. Describe it in words instead.", !ok);
      }
      if (m.tool_name === "open_growth_check") {
        live.handoff = Date.now();
        live.spokeAfter = false;
        unmark();
        openGrowthCheck();
        return reply(
          "The Free Growth Check is now open on their screen. In one or two short sentences: tell them to answer the questions there and that it takes about three minutes, thank them, say goodbye, and end the call.",
        );
      }
      reply("This tool is not available on this page.", true);
    },
    [reveal],
  );

  const start = useCallback(
    async (from: VoiceOpen = {}) => {
      if (call.current) return;
      how.current = from;
      setProblem(null);
      setLines([]);
      setMuted(false);
      setShowing(null);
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

        const res = await fetch("/api/voice", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ entry: from.entry ?? "button", topic: from.topic, path: window.location.pathname }),
        });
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
              if (live.handoff) live.spokeAfter = true;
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
            case "client_tool_call":
              void runTool(m, live, ws);
              break;
            case "error":
              if (m.fatal) {
                setProblem("off");
                stop("error");
              }
              break;
          }
        };

        // The agent hung up, or the line dropped. Before session_ready it never started. Its last words may still be
        // queued here, so they play to the end before the call closes
        ws.onclose = () => {
          if (call.current !== live) return;
          if (!ready) {
            setProblem("off");
            return stop("error");
          }
          live.ws = undefined;
          const left = Math.max(0, live.next - ctx.currentTime);
          live.timers.push(
            window.setTimeout(() => {
              if (call.current !== live) return;
              stop("ended");
              if (live.handoff) setOpen(false);
            }, left * 1000 + 150),
          );
        };

        live.timers.push(window.setTimeout(() => call.current === live && stop("ended"), MAX_MS));
        live.timers.push(
          window.setInterval(() => {
            if (!ready || call.current !== live) return;
            const talking = live.next > ctx.currentTime + 0.05;
            setPhase(talking ? "speaking" : "listening");
            // After the hand off to the Free Growth Check: close once the goodbye has played, even if the agent
            // never ends the call itself
            if (live.handoff) {
              const since = Date.now() - live.handoff;
              if ((live.spokeAfter && !talking && since > 2500) || since > 15000) {
                stop("ended");
                setOpen(false);
              }
            }
          }, 150),
        );
      } catch (err) {
        const kind = err instanceof Error && (err.message === "mic" || err.message === "busy") ? err.message : "off";
        if (c && call.current !== c) return teardown(c);
        setProblem(kind);
        stop("error");
      }
    },
    [say, stop, runTool],
  );

  useEffect(() => {
    const onOpen = (e: Event) => {
      setHello(false);
      setOpen(true);
      void start((e as CustomEvent<VoiceOpen | undefined>).detail ?? {});
    };
    // The Auto Walkthrough takes over: end the call so the two never talk at once
    const onWalk = () => {
      if (!call.current) return setOpen(false);
      stop("idle");
      setOpen(false);
    };
    window.addEventListener(VOICE_EVENT, onOpen);
    window.addEventListener(WALK_EVENT, onWalk);
    return () => {
      window.removeEventListener(VOICE_EVENT, onOpen);
      window.removeEventListener(WALK_EVENT, onWalk);
      const c = call.current;
      call.current = null;
      if (c) teardown(c);
    };
  }, [start, stop]);

  // Keep the newest caption in view
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [lines]);

  // Once per visit, a few seconds in: a small hello next to the launcher says what Webi is, for visitors new to AI
  useEffect(() => {
    if (sessionStorage.getItem(HELLO_KEY)) return;
    const show = window.setTimeout(() => {
      sessionStorage.setItem(HELLO_KEY, "1");
      setHello(true);
    }, HELLO_AFTER);
    return () => clearTimeout(show);
  }, []);
  useEffect(() => {
    if (!hello) return;
    const hide = window.setTimeout(() => setHello(false), 16000);
    return () => clearTimeout(hide);
  }, [hello]);

  const launch = () => {
    setHello(false);
    setOpen(true);
    void start({ entry: "button" });
  };

  if (!open) {
    return (
      <div className="webi-launch fixed bottom-4 right-4 z-[90] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        {hello && (
          <div role="status" className="voice-in relative w-[292px] rounded-[18px] border border-black/10 bg-white p-4 pr-10 shadow-[0_18px_44px_-18px_rgba(0,0,0,0.35)]">
            <p className="text-[16px] font-semibold leading-snug">Hi there. I am Webi.</p>
            <p className="mt-1 text-[15px] leading-snug text-black/65">Tap and just talk. I answer your questions and show you around the site.</p>
            <button
              type="button"
              onClick={() => setHello(false)}
              aria-label="Close"
              className="absolute right-2.5 top-2.5 flex size-7 items-center justify-center rounded-full text-black/50 transition-colors hover:bg-black/5 hover:text-black"
            >
              <X size={14} />
            </button>
          </div>
        )}
        <button
          type="button"
          onClick={launch}
          aria-label={`Talk to ${VOICE_NAME} our AI voice guide`}
          className="webi-pill flex items-center gap-3 rounded-full bg-[#0a0a0a] py-1.5 pl-1.5 pr-5 text-left sm:py-2 sm:pl-2 sm:pr-6 text-white shadow-[0_18px_40px_-14px_rgba(0,0,0,0.6)] transition-transform duration-200 hover:-translate-y-0.5"
        >
          <span aria-hidden className="webi-dot relative flex size-10 shrink-0 items-center justify-center rounded-full bg-lime text-black sm:size-11">
            <MicGlyph size={19} />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-semibold sm:text-[16px]">{`Talk to ${VOICE_NAME}`}</span>
            <span className="hidden text-[13px] text-white/60 sm:block">Our AI voice guide</span>
          </span>
        </button>
      </div>
    );
  }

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
  // The place card shows only while the visitor is still on that page
  const shown = showing && stopById(PLACES[showing].stop)?.path === norm(pathname) ? PLACES[showing] : null;
  const spoke = lines.some((l) => l.role === "user");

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
    <section aria-label={`Voice call with ${VOICE_NAME}`} className="fixed inset-x-3 bottom-3 z-[110] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[404px]">
      <div className="voice-in rounded-[24px] border border-black/10 bg-white p-5 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.4)]">
        <div className="flex items-center gap-3">
          <span ref={orb} aria-hidden className={`voice-orb bg-lime ${phase}`}>
            <MicGlyph />
          </span>
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 leading-tight">
              <span className="text-[17px] font-semibold">{VOICE_NAME}</span>
              <span className="rounded-full bg-black/[0.06] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-black/60">AI voice guide</span>
            </p>
            <p aria-live="polite" className="mt-1 flex items-center gap-1.5 text-[14px] text-black/55">
              {!problem && <span aria-hidden className={`size-1.5 rounded-full ${live && phase !== "connecting" ? "bg-[#4f9d2a]" : "bg-black/25"}`} />}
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

        {shown && live && (
          <div className="voice-in mt-4 flex items-center gap-3 rounded-[14px] bg-[#f1f8de] px-3.5 py-2.5">
            <span aria-hidden className="relative flex size-2.5 shrink-0">
              <span className="wt-ping absolute inset-0 rounded-full bg-[#8bc43d]" />
              <span className="relative size-2.5 rounded-full bg-[#4f9d2a]" />
            </span>
            <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-black/55">Now showing</span>
            <span className="min-w-0 truncate text-[15px] font-semibold">{shown.label}</span>
          </div>
        )}

        {lines.length > 0 && (
          <div ref={log} data-no-i18n className="mt-4 max-h-[96px] space-y-2 overflow-y-auto text-[15px] leading-snug sm:max-h-[150px]">
            {lines.map((l) => (
              <p key={`${l.role}${l.turn}`} className={l.role === "user" ? "text-black/45" : "text-black"}>
                {l.text.trim()}
              </p>
            ))}
          </div>
        )}

        {live && !spoke && !shown && !problem && (
          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-black/45">Try saying</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {HINTS.map((h) => (
                <li key={h} className="rounded-full border border-black/12 px-3 py-1.5 text-[14px] leading-none text-black/75">
                  {h}
                </li>
              ))}
            </ul>
          </div>
        )}

        {problem && (
          <p role="alert" className="mt-4 text-[15px] leading-snug">
            {PROBLEMS[problem]}
          </p>
        )}

        <p className="mt-4 text-[13px] leading-snug text-black/50">
          <span>You are talking to an AI. Your first real call is with Abdul.</span>
          {lang === "sv" && <span> Webi speaks English for now.</span>}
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
                onClick={() => void start(how.current)}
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
