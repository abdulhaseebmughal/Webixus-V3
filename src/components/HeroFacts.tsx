"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The quiet facts on both sides of the home headline. They are not there at first: a few seconds after the hero opens
 * they fade in while their numbers count up, stay for a moment, then fade out. Then it waits and runs again, like
 * the figures in a video, for as long as the hero is on screen. With reduced motion they simply show, still.
 * Only numbers the site already states: never invent a metric here. Desktop only.
 */

type Fact = { label: string; to?: number; from?: number; decimals?: number; suffix?: string; text?: string };

const LEFT: Fact[] = [
  { label: "Projects delivered", to: 80, suffix: "+" },
  { label: "Countries served", to: 10, suffix: "+" },
  { label: "LinkedIn rating", to: 4.9, decimals: 1 },
];
const RIGHT: Fact[] = [
  { label: "AI replies", to: 24, suffix: "/7" },
  { label: "Building since", to: 2024, from: 2000 },
  { label: "Sales team", text: "None" },
];

// The rhythm of one run, in milliseconds
const FIRST = 3500; // after the hero opens
const FADE_IN = 900;
const COUNT = 1600;
const HOLD = 3800;
const FADE_OUT = 1100;
const REST = 7000; // hidden between runs

const ease = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);

function value(f: Fact, t: number) {
  if (f.text) return f.text;
  const from = f.from ?? 0;
  const n = from + (f.to! - from) * ease(t);
  return `${n.toFixed(f.decimals ?? 0)}${f.suffix ?? ""}`;
}

function Column({ facts, side, shown, t }: { facts: Fact[]; side: "left" | "right"; shown: boolean; t: number }) {
  return (
    <dl
      aria-hidden={!shown}
      className={`pointer-events-none absolute top-[209px] z-10 hidden w-[320px] font-mono text-[16px] uppercase leading-[34px] tracking-[0.04em] text-black/55 lg:block ${
        side === "left" ? "left-[100px]" : "right-[100px]"
      }`}
      style={{ opacity: shown ? 1 : 0, transition: `opacity ${shown ? FADE_IN : FADE_OUT}ms ease` }}
    >
      {facts.map((f) => (
        <div key={f.label} className="flex items-baseline justify-between gap-6">
          <dt>{f.label}</dt>
          <dd className="tabular-nums text-black/80">{value(f, t)}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function HeroFacts() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [t, setT] = useState(0); // how far the counters have run, 0 to 1

  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.setTimeout(() => {
        setT(1);
        setShown(true);
      }, 0);
      return () => window.clearTimeout(id);
    }

    const timers: number[] = [];
    let raf = 0;
    let running = false;
    const clear = () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers.length = 0;
      cancelAnimationFrame(raf);
    };
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));

    // One run: fade in while counting, hold, fade out, rest, again
    const run = () => {
      setT(0);
      setShown(true);
      const start = performance.now();
      const tick = (now: number) => {
        const p = (now - start) / COUNT;
        setT(Math.min(p, 1));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      later(() => setShown(false), COUNT + HOLD);
      later(run, COUNT + HOLD + FADE_OUT + REST);
    };

    // Only while the hero is on screen; coming back starts the rhythm again
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        later(run, FIRST);
      } else if (!entry.isIntersecting && running) {
        running = false;
        clear();
        setShown(false);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clear();
    };
  }, []);

  return (
    <div ref={ref} className="contents">
      <Column facts={LEFT} side="left" shown={shown} t={t} />
      <Column facts={RIGHT} side="right" shown={shown} t={t} />
    </div>
  );
}
