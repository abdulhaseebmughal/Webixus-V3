"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, MessageCircle, Mic, Pause, Play, Volume2, VolumeX, X } from "@/components/icons";
import { useLang } from "@/components/i18n/LangProvider";
import { ASK, buildPlan, GOAL_PAGE, NEXT, pageOf, QUIZ, ROLE_LINE, siteIntro, spoken, stopById, stopSeconds, STRATEGY, tourFor, type Goal, type TourStop } from "@/data/tour";
import { openGrowthCheck } from "@/lib/growth-check";
import { openVoice, VOICE_EVENT, VOICE_READY } from "@/lib/voice";
import { WALK_EVENT } from "@/lib/walkthrough";

/** The Webi buttons show a microphone while the voice guide is on and a speech bubble while it is off */
const WebiIcon = VOICE_READY ? Mic : MessageCircle;

/**
 * The Auto Walkthrough. For visitors with little time: it shows them around, section by section,
 * with a short caption, an optional voice and a timer that counts down so they always know how long is left.
 *
 * Two ways in
 * - This page: every stop on the current page, then two questions (what they want and what blocks them) and the
 *   best next page for their answers, which it offers to walk them through as well.
 * - Whole website: three quick taps (who they are, what they want, how much time they have), then their strategy
 *   (what we would do for them in three steps) and a personal route across pages built by buildPlan in
 *   src/data/tour.ts. It leads with what fits them. It works the same every time and needs no AI call.
 * Every stop card says what comes next, and the voice says so when the tour moves to another page.
 * Answers are saved through /api/walkthrough. The run lives in sessionStorage so it carries on across pages.
 *
 * Webi, the voice guide (src/components/VoiceAgent.tsx), works with it: at the start, at each question and at every
 * stop the visitor can switch to talking instead. The walkthrough then closes and Webi picks up where they were. The two
 * never run at once: opening Webi closes the walkthrough and opening the walkthrough ends the call.
 *
 * Every screen docks at the bottom right (a sheet at the bottom on phones), so the page stays in view.
 */

type Answer = { q: string; a: string; key?: string };
type Run = {
  mode: "page" | "site";
  queue: string[];
  index: number;
  answers: Answer[];
  goal?: Goal;
  role?: string;
};
type Phase =
  | { kind: "closed" }
  | { kind: "choose" }
  | { kind: "quiz"; step: number }
  | { kind: "plan" }
  | { kind: "tour" }
  | { kind: "ask"; step: "want" | "friction" | "next" }
  | { kind: "finish" };

const KEY = "wx-walkthrough";

const fmt = (sec: number) => `${Math.floor(Math.max(0, sec) / 60)}:${String(Math.max(0, Math.round(sec)) % 60).padStart(2, "0")}`;
// Estimate for a tour: each stop's reading time plus a few seconds for scrolling through its section
const totalOf = (ids: string[]) => ids.reduce((n, id) => n + (stopById(id) ? stopSeconds(stopById(id)!) + 2 : 0), 0);

/**
 * What the voice says at a stop, like a presenter. A whole website tour opens with who they are and what they want
 * and how long it takes. A page tour says how many stops the page has after its first line. When the next stop is on
 * another page it says where it goes, and on the last stop it closes the tour.
 */
function presenterLine(run: Run | null, stop: TourStop, lang: string, t: (s: string) => string) {
  const sv = lang === "sv";
  const line = t(spoken(stop));
  if (!run) return line;
  let out = line;
  const n = run.queue.length;
  const min = Math.max(1, Math.round(totalOf(run.queue) / 60));
  const mins = sv ? `${min} ${min === 1 ? "minut" : "minuter"}` : `${min} ${min === 1 ? "minute" : "minutes"}`;
  if (run.index === 0) {
    if (run.mode === "site" && run.goal) out = `${siteIntro(run.role ?? "", run.goal, n, mins, lang)} ${line}`;
    else if (n > 2) out = `${line} ${sv ? `Den här sidan har ${n} korta stopp, och det tar ungefär ${mins}. Då kör vi!` : `This page has ${n} short stops, and it takes about ${mins}. Let's go!`}`;
  }
  // Moving to another page: say where we go, so the visitor always knows where they are
  const next = stopById(run.queue[run.index + 1] ?? "");
  const nextPage = next && next.path !== stop.path ? pageOf(next) : undefined;
  if (nextPage) out += sv ? ` Nu går vi vidare till sidan ${t(nextPage.name)}.` : ` Next, let's head over to the ${nextPage.name} page.`;
  if (run.index === n - 1 && n > 1) out += sv ? " Och det var rundturen. Tack för att du lyssnade!" : " And that's the tour. Thanks for listening!";
  return out;
}

/**
 * A spoken line made smooth for the voice: a "..." pause becomes a short comma pause (or a full stop before a new
 * sentence), so the voice never goes quiet in the middle of a line
 */
function forSpeech(text: string) {
  return text
    .replace(/\s*(?:\.\.\.|…)\s*(?=[A-ZÅÄÖ])/g, ". ")
    .replace(/\s*(?:\.\.\.|…)\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

/** The most natural voice the browser has: Natural or neural voices first (Edge), then online ones (Chrome), then any */
function bestVoice(lang: string) {
  const want = lang === "sv" ? ["sv"] : ["en-gb", "en-us", "en"];
  const score = (v: SpeechSynthesisVoice) => {
    const l = v.lang.toLowerCase().replace("_", "-");
    const i = want.findIndex((w) => l.startsWith(w));
    if (i < 0) return -1;
    return (want.length - i) * 10 + (/natural|neural/i.test(v.name) ? 100 : /online|google/i.test(v.name) ? 50 : 0);
  };
  return window.speechSynthesis
    .getVoices()
    .map((v) => ({ v, s: score(v) }))
    .filter((x) => x.s >= 0)
    .sort((a, b) => b.s - a.s)[0]?.v;
}

export default function Walkthrough() {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, t } = useLang();
  const [phase, setPhase] = useState<Phase>({ kind: "closed" });
  const [run, setRun] = useState<Run | null>(null);
  const [voice, setVoice] = useState(true);
  const [paused, setPaused] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [want, setWant] = useState("");
  // The stops of this page whose section is really on it (a case study without a video has no voice part)
  const [here, setHere] = useState<string[]>([]);
  const started = useRef(0);
  const elapsedRef = useRef(0);
  const lastStop = useRef<string | null>(null);
  const restored = useRef(false);

  const page = tourFor(pathname);
  const stop: TourStop | undefined = run && phase.kind === "tour" ? stopById(run.queue[run.index]) : undefined;

  // Carry on after a page change or reload: the run and the phase are kept for this tab
  useEffect(() => {
    if (restored.current) return;
    restored.current = true;
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as { run: Run; phase: Phase; voice: boolean } | null;
      if (saved?.run && (saved.phase.kind === "tour" || saved.phase.kind === "ask" || saved.phase.kind === "finish")) {
        // Only stops that still exist: a run saved before the script changed must not get stuck
        const queue = saved.run.queue.filter((id) => stopById(id));
        if (saved.phase.kind === "tour" && !queue.length) return;
        // eslint-disable-next-line react-hooks/set-state-in-effect -- restoring a run saved by this tab
        setRun({ ...saved.run, queue, index: Math.min(saved.run.index, Math.max(0, queue.length - 1)) });
        setPhase(saved.phase);
        setVoice(saved.voice);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (phase.kind === "closed") sessionStorage.removeItem(KEY);
    else if (run) sessionStorage.setItem(KEY, JSON.stringify({ run, phase, voice }));
  }, [run, phase, voice]);

  useEffect(() => {
    const open = () => {
      window.speechSynthesis?.cancel();
      const p = tourFor(window.location.pathname);
      setHere(p ? p.stops.filter((s) => document.querySelector(`[data-tour="${s.section}"]`)).map((s) => s.id) : []);
      setRun(null);
      setPaused(false);
      setPhase({ kind: "choose" });
    };
    window.addEventListener(WALK_EVENT, open);
    return () => window.removeEventListener(WALK_EVENT, open);
  }, []);

  const close = useCallback(() => {
    window.speechSynthesis?.cancel();
    document.querySelectorAll("[data-tour-active]").forEach((el) => el.removeAttribute("data-tour-active"));
    setPhase({ kind: "closed" });
    setRun(null);
  }, []);

  // Webi takes over: the walkthrough steps aside so the two never talk at once
  useEffect(() => {
    window.addEventListener(VOICE_EVENT, close);
    return () => window.removeEventListener(VOICE_EVENT, close);
  }, [close]);

  // While it is open the Talk to Webi launcher steps aside (globals.css), so the bottom right has one card at a time
  const isOpen = phase.kind !== "closed";
  useEffect(() => {
    document.documentElement.toggleAttribute("data-walk", isOpen);
    return () => document.documentElement.removeAttribute("data-walk");
  }, [isOpen]);

  // Escape closes it, like any dialog
  useEffect(() => {
    if (phase.kind === "closed") return;
    const onKey = (ev: KeyboardEvent) => ev.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase.kind, close]);

  const saveRun = useCallback(
    (r: Run, extra: Record<string, unknown> = {}) => {
      void fetch("/api/walkthrough", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "save", mode: r.mode, path: pathname, lang, answers: r.answers, plan: r.queue, ...extra }),
      }).catch(() => {});
    },
    [pathname, lang],
  );

  const startPage = useCallback(
    (path: string) => {
      const p = tourFor(path);
      if (!p) return;
      // On this page only the parts it really has. Another page is checked as the tour reaches it
      const queue = path === pathname && here.length ? here : p.stops.map((s) => s.id);
      setRun({ mode: "page", queue, index: 0, answers: [] });
      setPaused(false);
      setPhase({ kind: "tour" });
      if (path !== pathname) router.push(path);
    },
    [pathname, router, here],
  );

  const runRef = useRef(run);
  useEffect(() => {
    runRef.current = run;
  }, [run]);

  const advance = useCallback(
    (by = 1) => {
      const r = runRef.current;
      if (!r) return;
      const i = r.index + by;
      if (i < 0) return;
      if (i >= r.queue.length) {
        window.speechSynthesis?.cancel();
        document.querySelectorAll("[data-tour-active]").forEach((el) => el.removeAttribute("data-tour-active"));
        setPhase(r.mode === "page" ? { kind: "ask", step: "want" } : { kind: "finish" });
        if (r.mode === "site") saveRun(r, { completed: true });
        return;
      }
      const nextRun = { ...r, index: i };
      runRef.current = nextRun;
      setRun(nextRun);
    },
    [saveRun],
  );

  // How long the current stop really takes: its reading time or the time to scroll through its section, whichever is longer
  const [dur, setDur] = useState(0);

  // Chrome loads its voices late: ask for them early so the most natural one is ready when the tour starts
  useEffect(() => {
    const synth = typeof window !== "undefined" ? window.speechSynthesis : undefined;
    if (!synth) return;
    synth.getVoices();
    const load = () => synth.getVoices();
    synth.addEventListener?.("voiceschanged", load);
    return () => synth.removeEventListener?.("voiceschanged", load);
  }, []);

  // One stop: go to its page, bring its section into view and light it up. Then, while the voice talks without a break,
  // scroll at a steady pace through the whole section so nothing in it is skipped. It moves on as soon as both the
  // voice and the scroll are finished. Scrolling by hand stops the auto scroll; the voice still finishes.
  useEffect(() => {
    if (!stop || paused) return;
    if (stop.path !== pathname) {
      router.push(stop.path);
      return;
    }
    let cancelled = false;
    let poll: ReturnType<typeof setInterval> | undefined;
    let raf = 0;
    // A stop always plays from its start, also after a pause or a voice change, so it is never heard half
    lastStop.current = stop.id;
    elapsedRef.current = 0;
    started.current = Date.now();
    const cleanup: (() => void)[] = [];

    const find = async () => {
      // A page that was just opened may still be loading: wait for its section for up to 8 seconds
      for (let i = 0; i < 80 && !cancelled; i++) {
        const el = document.querySelector<HTMLElement>(`[data-tour="${stop.section}"]`);
        if (el) return el;
        await new Promise((r) => setTimeout(r, 100));
      }
      return null;
    };
    void find().then((el) => {
      if (cancelled) return;
      if (!el) return advance();
      document.querySelectorAll("[data-tour-active]").forEach((x) => x !== el && x.removeAttribute("data-tour-active"));
      el.setAttribute("data-tour-active", "");
      const header = document.querySelector("header")?.getBoundingClientRect().height ?? 80;
      const rect = el.getBoundingClientRect();
      const startY = Math.max(0, rect.top + window.scrollY - header - 16);
      // The tour card sits at the bottom of the screen (bottom right on larger screens), so the section has to clear it
      const card = (document.querySelector('[role="dialog"][aria-label="Auto Walkthrough"]')?.getBoundingClientRect().height ?? 0) + 12;
      // The point where the bottom of the section reaches the bottom of what is visible
      const endY = Math.max(startY, rect.bottom + window.scrollY - (window.innerHeight - card) + 24);
      const travel = endY - startY;
      // What the voice says, cleaned for smooth speech, and about how long that takes at a clear pace
      const line = forSpeech(presenterLine(runRef.current, stop, lang, t));
      const talkSecs = line.split(/\s+/).length / 2.6;
      // The scroll through the section starts once the jump to it has settled. It finishes while the voice is still
      // talking, at a steady pace of 180 to 600 pixels a second, so a tall section never crawls
      const HOLD = 0.9;
      const speed = Math.min(600, Math.max(180, travel / Math.max(1, talkSecs * 0.7)));
      const scrollDur = travel > 60 ? Math.max(1.2, travel / speed) : 0;
      const scrollEnd = travel > 60 ? HOLD + scrollDur : 0;
      const total = Math.max(stopSeconds(stop), scrollEnd);
      setDur(total);
      window.scrollTo({ top: startY, behavior: "smooth" });

      // Stop the auto scroll the moment the visitor scrolls by hand
      let userScroll = false;
      const mine = () => (userScroll = true);
      const opts = { passive: true } as AddEventListenerOptions;
      window.addEventListener("wheel", mine, opts);
      window.addEventListener("touchmove", mine, opts);
      if (travel > 60) {
        // Soft start and soft stop, with no sudden rush in the middle
        const ease = (p: number) => -(Math.cos(Math.PI * p) - 1) / 2;
        const step = () => {
          if (cancelled || userScroll) return;
          const tSec = (Date.now() - started.current) / 1000;
          const p = Math.min(1, Math.max(0, (tSec - HOLD) / scrollDur));
          // Instant on purpose: the page has smooth scrolling on, and a smooth scroll started every frame never gets going
          if (tSec > HOLD) window.scrollTo({ top: startY + travel * ease(p), behavior: "instant" });
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      }

      // The voice presents the stop like a person talking: its spoken line from SAY in tour.ts (title and tip are on
      // the card), with an opening on the first stop and a closing on the last. The whole line is ONE utterance, so
      // the voice runs on without stopping between sentences (separate pieces left a gap of a second or two)
      let voiceOk = voice && "speechSynthesis" in window;
      let voiceDone = !voiceOk;
      let spoke = false;
      if (voiceOk) {
        const synth = window.speechSynthesis;
        const v = bestVoice(lang);
        synth.cancel();
        const u = new SpeechSynthesisUtterance(line);
        u.lang = lang === "sv" ? "sv-SE" : "en-GB";
        if (v) u.voice = v;
        // A natural pace: clear for native speakers and for anyone listening in a second language
        u.rate = 1;
        u.pitch = 1;
        u.onstart = () => (spoke = true);
        u.onend = () => (voiceDone = true);
        u.onerror = (e) => {
          if (e.error !== "interrupted" && e.error !== "canceled") voiceOk = false;
          voiceDone = true;
        };
        synth.speak(u);
        // Chrome's online Google voices stop one long utterance after about 15 seconds. A quick pause and resume
        // every 10 seconds keeps them talking; other voices do not need it
        if (v && !v.localService && /google/i.test(v.name)) {
          const keep = setInterval(() => {
            if (synth.speaking && !synth.paused) {
              synth.pause();
              synth.resume();
            }
          }, 10000);
          cleanup.push(() => clearInterval(keep));
        }
      }

      // Move on as soon as the voice is done and the scroll has reached the end of the section, so the talk flows
      // straight into the next stop. Without a voice (switched off, failed or never started) the stop keeps its
      // reading time. A safety net covers browsers that never report the end of speech
      poll = setInterval(() => {
        if (cancelled) return;
        const tSec = (Date.now() - started.current) / 1000;
        if (voiceOk && !spoke && tSec > 5) voiceOk = false;
        const scrolled = userScroll || tSec >= scrollEnd;
        const ready = voiceOk ? voiceDone && scrolled : tSec >= total;
        if (ready || tSec >= total + 25) {
          clearInterval(poll);
          setTimeout(() => !cancelled && advance(), 200);
        }
      }, 100);
      const off = () => {
        window.removeEventListener("wheel", mine);
        window.removeEventListener("touchmove", mine);
      };
      cleanup.push(off);
    });
    return () => {
      cancelled = true;
      if (poll) clearInterval(poll);
      cancelAnimationFrame(raf);
      window.speechSynthesis?.cancel();
      cleanup.forEach((fn) => fn());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the stop restarts only when these change, not on every tick
  }, [stop?.id, pathname, paused, voice, lang]);

  // The clock: it ticks while the tour plays
  useEffect(() => {
    if (!stop || paused) return;
    const tick = () => {
      elapsedRef.current = (Date.now() - started.current) / 1000;
      setElapsed(lastStop.current === stop.id ? elapsedRef.current : 0);
    };
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [stop, paused]);

  const curDur = stop ? Math.max(dur, stopSeconds(stop)) : 0;
  const remaining = useMemo(() => {
    if (!run) return 0;
    return totalOf(run.queue.slice(run.index + 1)) + Math.max(0, curDur - elapsed);
  }, [run, curDur, elapsed]);

  const togglePause = () => {
    if (!paused) window.speechSynthesis?.cancel();
    // Playing again replays the current stop from its start, voice included
    else elapsedRef.current = 0;
    setPaused((p) => !p);
  };
  const toggleVoice = () => {
    if (voice) window.speechSynthesis?.cancel();
    setVoice((v) => !v);
  };

  // Whole website: three quick taps, then the plan
  const answerQuiz = (a: string) => {
    if (phase.kind !== "quiz") return;
    const q = QUIZ[phase.step];
    const answers = [...(run?.answers ?? []).filter((x) => x.key !== q.key), { key: q.key, q: q.question, a }];
    if (phase.step + 1 < QUIZ.length) {
      setRun({ mode: "site", queue: [], index: 0, answers });
      setPhase({ kind: "quiz", step: phase.step + 1 });
      return;
    }
    const plan = buildPlan(answers.map((x) => ({ key: x.key ?? "", a: x.a })));
    const r: Run = { mode: "site", queue: plan.stops, index: 0, answers, goal: plan.goal, role: plan.role };
    setRun(r);
    saveRun(r);
    setPhase({ kind: "plan" });
  };

  if (phase.kind === "closed") return null;

  // Every screen docks at the bottom right (a sheet at the bottom on phones) with no dim behind it, so the page stays
  // in view and clicks pass through around the card. During the tour the scroll keeps each section above it
  const shell =
    "wt-in pointer-events-auto relative max-h-[calc(100dvh-24px)] w-full max-w-[680px] overflow-y-auto rounded-[20px] border border-black/10 bg-white text-[#0a0a0a] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.3)] sm:max-h-[calc(100dvh-48px)] sm:max-w-[440px]";
  const primary = "inline-flex h-11 items-center gap-2 rounded-full bg-[#0a0a0a] px-6 text-[15px] text-white transition-opacity duration-150 hover:opacity-80";
  const secondary = "inline-flex h-11 items-center rounded-full border border-black/20 px-5 text-[15px] transition-colors duration-150 hover:border-black";
  const quiet = "inline-flex h-11 items-center px-2 text-[15px] text-black/70 transition-colors duration-150 hover:text-black";
  // Switch to talking: Webi picks up from here. Shown only when voice is set up (globals.css .voice-only).
  // While the voice is off the same buttons open Chat with Webi (src/components/WebiChat.tsx)
  const talkInstead = (
    <span className="voice-only">
      <button type="button" onClick={() => openVoice({ entry: "tour_start" })} className="mt-5 flex items-center gap-2 text-[14px] text-black/70 transition-colors duration-150 hover:text-black">
        <WebiIcon className="size-4" strokeWidth={1.5} />
        {VOICE_READY ? "Rather say it out loud? Talk to Webi" : "Rather ask a question? Chat with Webi"}
      </button>
    </span>
  );
  const chip = "rounded-full border border-black/15 px-4 py-2 text-[15px] transition-colors duration-150 hover:border-black";
  const control = "flex size-9 items-center justify-center rounded-full border border-black/15 transition-colors duration-150 hover:border-black disabled:opacity-30 disabled:hover:border-black/15";
  const title = "font-display text-[30px] leading-[1.12] tracking-[-0.01em]";
  const body = "mt-2 text-[16px] leading-[24px] text-black/75";
  const head = (label: string) => (
    <div className="flex items-center justify-between gap-3 px-6 pt-5">
      <span className="text-[12px] uppercase tracking-[0.14em] text-black/65">{label}</span>
      <button type="button" onClick={close} aria-label="Close the walkthrough" className="-mr-1.5 flex size-8 items-center justify-center transition-opacity duration-150 hover:opacity-50">
        <X className="size-5" strokeWidth={1.5} />
      </button>
    </div>
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-[105] flex items-end justify-center p-3 sm:justify-end sm:p-6">
      <div role="dialog" aria-modal="false" aria-label="Auto Walkthrough" className={shell}>
      <div className="min-w-0">
        {phase.kind === "choose" && (
          <div className="pb-6">
            {head("Auto Walkthrough")}
            <div className="px-6">
              <p className={`mt-4 ${title}`}>Short on time? Let me show you around.</p>
              <p className={body}>We value your time. You see how long it takes before you start and you can pause or stop anytime.</p>
              <div className="mt-5 border-b border-black/10">
                {page && here.length > 0 && (
                  <button type="button" onClick={() => startPage(pathname)} className="flex w-full items-center justify-between gap-4 border-t border-black/10 py-4 text-left transition-opacity duration-150 hover:opacity-60">
                    <span>
                      <span className="block text-[17px]">Walk me through this page</span>
                      <span className="mt-0.5 block text-[14px] text-black/70">{`${here.length} stops · about ${fmt(totalOf(here))}`}</span>
                    </span>
                    <ArrowRight className="size-5 shrink-0" strokeWidth={1.5} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setRun({ mode: "site", queue: [], index: 0, answers: [] });
                    setPhase({ kind: "quiz", step: 0 });
                  }}
                  className="flex w-full items-center justify-between gap-4 border-t border-black/10 py-4 text-left transition-opacity duration-150 hover:opacity-60"
                >
                  <span>
                    <span className="block text-[17px]">Walk me through the whole website</span>
                    <span className="mt-0.5 block text-[14px] text-black/70">Three quick taps. Then a route picked for your goal.</span>
                  </span>
                  <ArrowRight className="size-5 shrink-0" strokeWidth={1.5} />
                </button>
                <span className="voice-only">
                  <button type="button" onClick={() => openVoice({ entry: "tour_start" })} className="flex w-full items-center justify-between gap-4 border-t border-black/10 py-4 text-left transition-opacity duration-150 hover:opacity-60">
                    <span>
                      <span className="block text-[17px]">{VOICE_READY ? "Talk it through with Webi" : "Chat it through with Webi"}</span>
                      <span className="mt-0.5 block text-[14px] text-black/70">{VOICE_READY ? "Just talk. Our AI guide shows you the parts that fit you." : "Just ask. Our AI guide shows you the parts that fit you."}</span>
                    </span>
                    <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-full bg-lime">
                      <WebiIcon className="size-4" strokeWidth={1.6} />
                    </span>
                  </button>
                </span>
              </div>
              <button type="button" onClick={toggleVoice} className="mt-4 inline-flex items-center gap-2 text-[14px] text-black/75 transition-colors duration-150 hover:text-black" aria-pressed={voice}>
                {voice ? <Volume2 className="size-4" strokeWidth={1.5} /> : <VolumeX className="size-4" strokeWidth={1.5} />}
                {voice ? "Voice on" : "Voice off"}
              </button>
            </div>
          </div>
        )}

        {phase.kind === "quiz" && (
          <div className="pb-6">
            {head("Your personal tour")}
            <div className="px-6">
              <div className="mt-4 flex items-center gap-3">
                <span className="text-[13px] tabular-nums text-black/65">{`Question ${phase.step + 1} of ${QUIZ.length}`}</span>
                <span className="flex gap-1" aria-hidden>
                  {QUIZ.map((q, i) => (
                    <span key={q.key} className={`h-[2px] w-6 ${i <= phase.step ? "bg-[#0a0a0a]" : "bg-black/15"}`} />
                  ))}
                </span>
              </div>
              <p className={`mt-3 ${title}`}>{QUIZ[phase.step].question}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {QUIZ[phase.step].choices.map((c) => (
                  <button key={c} type="button" onClick={() => answerQuiz(c)} className={chip}>
                    {c}
                  </button>
                ))}
              </div>
              {talkInstead}
              {phase.step > 0 && (
                <button type="button" onClick={() => setPhase({ kind: "quiz", step: phase.step - 1 })} className="mt-5 inline-flex items-center gap-1.5 text-[14px] text-black/65 transition-colors hover:text-black">
                  <ArrowLeft className="size-4" strokeWidth={1.5} /> Back
                </button>
              )}
            </div>
          </div>
        )}

        {phase.kind === "plan" && run && (
          <div className="pb-6">
            {head("Your strategy")}
            <div className="px-6">
              {/* Strategy first: what we would do for them, in three steps. Then the route that shows it */}
              <p className={`mt-4 ${title}`}>{STRATEGY[run.goal ?? "unsure"].title}</p>
              {ROLE_LINE[run.role ?? ""] && <p className={body}>{ROLE_LINE[run.role ?? ""]}</p>}
              <ol className="mt-5 flex flex-col gap-2.5">
                {STRATEGY[run.goal ?? "unsure"].steps.map((s, i) => (
                  <li key={s} className="flex items-start gap-3 text-[16px] leading-[24px]">
                    <span aria-hidden className="mt-px flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#0a0a0a] text-[12px] tabular-nums text-white">{`${i + 1}`}</span>
                    {s}
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-[12px] uppercase tracking-[0.14em] text-black/65">Your route</p>
              <ol className="mt-2 border-t border-black/10 pt-3 text-[15px] leading-[26px]">
                {run.queue.map((id, i) => {
                  const s = stopById(id);
                  const p = s ? pageOf(s) : undefined;
                  const first = !!s && stopById(run.queue[i - 1] ?? "")?.path !== s.path;
                  return (
                    <li key={id} className="flex gap-3">
                      <span className="w-4 shrink-0 tabular-nums text-black/55">{`${i + 1}`}</span>
                      <span>
                        {t(s?.title ?? "")}
                        {first && p && p.name !== s?.title && <span className="text-black/50">{` · ${t(p.name)}`}</span>}
                      </span>
                    </li>
                  );
                })}
              </ol>
              <div className="mt-6 flex items-center justify-between gap-3">
                <span className="text-[14px] text-black/70">{`About ${fmt(totalOf(run.queue))}`}</span>
                <button type="button" onClick={() => setPhase({ kind: "tour" })} className={primary}>
                  Start my tour <ArrowRight className="size-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        )}

        {phase.kind === "tour" && run && stop && (
          <div className="pb-5">
            {head(`${run.mode === "site" ? "Your tour" : "Page tour"} · ${run.index + 1} / ${run.queue.length}`)}
            <div className="px-6">
              <p className={`mt-2 ${title}`}>{t(stop.title)}</p>
              <p className={body}>{t(stop.text)}</p>
              {stop.tip && (
                <p className="mt-3 flex items-baseline gap-2.5 text-[15px] leading-[22px]">
                  <span className="shrink-0 text-[11px] uppercase tracking-[0.14em] text-black/60">Try</span>
                  {t(stop.tip)}
                </p>
              )}
              {/* What comes next, so at every part the visitor knows where the tour goes */}
              {(() => {
                const next = stopById(run.queue[run.index + 1] ?? "");
                const np = next && next.path !== stop.path ? pageOf(next) : undefined;
                const showPage = !!np && np.name !== next?.title;
                return (
                  <p className="mt-2 flex items-baseline gap-2.5 text-[15px] leading-[22px] text-black/70">
                    <span className="shrink-0 text-[11px] uppercase tracking-[0.14em] text-black/60">Up next</span>
                    <span>
                      {next ? t(next.title) : run.mode === "site" ? t("Your next step") : t("Your best next step")}
                      {showPage && np && <span className="text-black/50">{` · ${t(np.name)}`}</span>}
                    </span>
                  </p>
                );
              })()}
              <div className="mt-5 h-[2px] bg-black/10" aria-hidden>
                <span className="block h-full bg-[#0a0a0a] transition-[width] duration-300" style={{ width: `${Math.min(100, ((run.index + Math.min(1, elapsed / Math.max(1, curDur))) / run.queue.length) * 100)}%` }} />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[14px] tabular-nums text-black/70" aria-live="off">{`${fmt(remaining)} left`}</span>
                <div className="flex items-center gap-1.5">
                  <span className="voice-only">
                    <button type="button" onClick={() => openVoice({ entry: "tour_stop", topic: stop.id })} aria-label="Ask Webi" className="flex h-9 items-center gap-1.5 rounded-full bg-lime px-2.5 text-[14px] font-semibold transition-opacity duration-150 hover:opacity-80 sm:px-3.5">
                      <WebiIcon className="size-4" strokeWidth={1.6} />
                      <span className="hidden sm:inline">Ask Webi</span>
                    </button>
                  </span>
                  <button type="button" onClick={toggleVoice} aria-label={voice ? "Mute voice" : "Turn voice on"} className={control}>
                    {voice ? <Volume2 className="size-4" strokeWidth={1.5} /> : <VolumeX className="size-4" strokeWidth={1.5} />}
                  </button>
                  <button type="button" onClick={() => { window.speechSynthesis?.cancel(); advance(-1); }} disabled={run.index === 0} aria-label="Previous stop" className={control}>
                    <ArrowLeft className="size-4" strokeWidth={1.5} />
                  </button>
                  <button type="button" onClick={togglePause} aria-label={paused ? "Play" : "Pause"} className="flex size-9 items-center justify-center rounded-full bg-[#0a0a0a] text-white transition-opacity hover:opacity-80">
                    {paused ? <Play className="size-4" strokeWidth={1.5} /> : <Pause className="size-4" strokeWidth={1.5} />}
                  </button>
                  <button type="button" onClick={() => { window.speechSynthesis?.cancel(); advance(); }} aria-label="Next stop" className={control}>
                    <ArrowRight className="size-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {phase.kind === "ask" && run && (
          <div className="pb-6">
            {head("Before you go")}
            <div className="px-6">
              {phase.step !== "next" ? (
                <>
                  <p className={`mt-3 ${title}`}>{phase.step === "want" ? ASK.want.question : ASK.friction.question}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {(phase.step === "want" ? ASK.want.choices : ASK.friction.choices).map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => {
                          const q = phase.step === "want" ? ASK.want.question : ASK.friction.question;
                          const r = { ...run, answers: [...run.answers, { q, a: c }] };
                          setRun(r);
                          if (phase.step === "want") {
                            setWant(c);
                            setPhase({ kind: "ask", step: "friction" });
                          } else {
                            saveRun(r, { next: NEXT[want]?.path ?? null, completed: true });
                            setPhase({ kind: "ask", step: "next" });
                          }
                        }}
                        className={chip}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                  {talkInstead}
                  <button type="button" onClick={close} className="mt-4 block text-[14px] text-black/65 underline underline-offset-4 transition-colors hover:text-black">
                    Skip
                  </button>
                </>
              ) : (
                (() => {
                  const next = NEXT[want] ?? NEXT["Just exploring"];
                  const same = next.path === pathname;
                  return (
                    <>
                      <p className={`mt-3 ${title}`}>Thank you. Here is your best next step.</p>
                      <p className={body}>
                        {same ? "You are already in the right place. The fastest way forward is a free growth check made for you." : `Based on your answers ${t(next.label)} fits you best. Should I walk you through it?`}
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-2">
                        {!same && tourFor(next.path) && (
                          <button type="button" onClick={() => startPage(next.path)} className={primary}>
                            Yes walk me through <ArrowRight className="size-4" strokeWidth={1.5} />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            close();
                            openGrowthCheck();
                          }}
                          className={same ? primary : secondary}
                        >
                          Free Growth Check
                        </button>
                        <button type="button" onClick={close} className={quiet}>
                          No thanks
                        </button>
                      </div>
                    </>
                  );
                })()
              )}
            </div>
          </div>
        )}

        {phase.kind === "finish" && (
          <div className="pb-6">
            {head("That was your tour")}
            <div className="px-6">
              <p className={`mt-3 ${title}`}>Now you know us. Let us get to know you.</p>
              <p className={body}>Take the free growth check. In about 3 minutes you get a personal plan for your goal and what holds you back.</p>
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    close();
                    openGrowthCheck();
                  }}
                  className={primary}
                >
                  Free Growth Check
                </button>
                {run?.goal && GOAL_PAGE[run.goal] && (
                  <button type="button" onClick={() => startPage(GOAL_PAGE[run.goal!].path)} className={secondary}>
                    {`See ${t(GOAL_PAGE[run.goal].label)} in full`}
                  </button>
                )}
                <button type="button" onClick={close} className={quiet}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
