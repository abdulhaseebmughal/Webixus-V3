"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { CalendarCheck, Check, Compass, FileText, Flag, Map as MapIcon, MessageCircle, Search, type LucideIcon } from "lucide-react";
import type { EngineCard, ServiceEngine as Engine } from "@/data/service-pages";

/**
 * What the client gets, as a light card system: a heading with its line beside it, then one card per part. Each card
 * has a soft coloured graph paper area with a small live picture, a stepped pixel edge, and a title and a line below.
 * Light Scandinavian colours on purpose (soft blue, pink, sage on cloud). The pictures are drawn here in code and
 * only move while they are on screen. With reduced motion they stay still. All words come from src/data/service-pages.ts.
 */

const TONES = {
  blue: { bg: "#d9e4ef", ink: "#6b8fb2", soft: "#cfdeec", deep: "#4f7396" },
  pink: { bg: "#f1dbe0", ink: "#bb8592", soft: "#f0d3da", deep: "#9a5f6d" },
  sage: { bg: "#d9e5cd", ink: "#7c9f63", soft: "#d2e3c3", deep: "#5d7f45" },
} as const;
type Tone = (typeof TONES)[keyof typeof TONES];

const ICONS: Record<EngineCard["graphic"], LucideIcon> = { answers: Search, pages: FileText, monthly: CalendarCheck, chat: MessageCircle };
const ICON_SET: Record<NonNullable<EngineCard["icon"]>, LucideIcon> = {
  search: Search,
  file: FileText,
  calendar: CalendarCheck,
  chat: MessageCircle,
  flag: Flag,
  compass: Compass,
  map: MapIcon,
};
type Art = NonNullable<EngineCard["art"]>;
const CARD = "#ebe8e2"; // cloud, a shade deeper than the page

/** True while the element is on screen, the tab is open and motion is allowed */
function useActive(ref: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => setActive(visible && !document.hidden && !mq.matches);
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        update();
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [ref]);
  return active;
}

/** A fixed 572 by 454 drawing board, scaled to the width of its card */
function Board({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setScale(el.offsetWidth / 572);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="absolute inset-0">
      <div
        className="absolute left-0 top-0 h-[454px] w-[572px] origin-top-left transition-opacity duration-500"
        style={{ transform: `scale(${scale || 1})`, opacity: scale ? 1 : 0 }}
      >
        {children}
      </div>
    </div>
  );
}

/* ---------- Where you show up today: your name joined to four answer cards ---------- */

const TOOLS = ["ChatGPT", "Google", "Claude", "Perplexity"];
const SPOTS = [
  { x: 36, y: 36 },
  { x: 336, y: 36 },
  { x: 36, y: 298 },
  { x: 336, y: 298 },
];
// From the name in the middle out to each card
const LINKS = ["M286 205 V96 H236", "M286 205 V96 H336", "M286 249 V358 H236", "M286 249 V358 H336"];

function Answers({ tone, active, art }: { tone: Tone; active: boolean; art: Art }) {
  const names = art.items ?? TOOLS;
  const chip = art.chip ?? "Your name";
  return (
    <Board>
      <svg viewBox="0 0 572 454" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        {LINKS.map((d, i) => (
          <path key={`m${i}`} d={d} fill="none" stroke={tone.ink} strokeWidth={1.2} strokeDasharray="4 4" className="engine-march" style={{ animationPlayState: active ? "running" : "paused" }} />
        ))}
        {LINKS.map((d, i) => (
          <path
            key={`p${i}`}
            d={d}
            pathLength={100}
            fill="none"
            stroke={tone.deep}
            strokeWidth={8}
            strokeLinecap="round"
            className="engine-pulse"
            style={{ animationPlayState: active ? "running" : "paused", animationDelay: `${i * 0.25}s` }}
          />
        ))}
      </svg>
      {SPOTS.map((spot, i) => (
        <div key={i} className="absolute h-[120px] w-[200px] rounded-[12px] bg-white px-4 py-3.5" style={{ left: spot.x, top: spot.y }}>
          <p className="text-[13px] font-semibold text-[#1f2328]">{names[i % names.length]}</p>
          <p className="mt-1 text-[11px] text-[#8b8f94]">{art.sub ?? "Who should I hire"}</p>
          <span className="mt-2.5 block h-[6px] w-[78%] rounded-full bg-[#eceae6]" />
          <span
            className="engine-hit mt-2 inline-flex h-[20px] items-center rounded-full px-2.5 text-[11px] font-medium"
            style={{ background: tone.soft, color: tone.deep, animationPlayState: active ? "running" : "paused", animationDelay: `${i * 0.25}s` }}
          >
            {chip}
          </span>
          <span className="mt-2 block h-[6px] w-[56%] rounded-full bg-[#eceae6]" />
        </div>
      ))}
      <div className="absolute left-[221px] top-[205px] flex h-[44px] w-[130px] items-center justify-center rounded-full bg-white text-[14px] font-semibold" style={{ color: tone.deep }}>
        {art.center ?? "Your name"}
      </div>
    </Board>
  );
}

/* ---------- Pages AI understands: a stack of simple pages that slowly cycles ---------- */

const PAGES = ["Services", "Questions and answers", "About", "Client stories", "Contact"];

function Pages({ tone, active, art }: { tone: Tone; active: boolean; art: Art }) {
  const pages = art.items ?? PAGES;
  const order = useRef(pages.map((_, i) => i));
  const [cards, setCards] = useState(() => pages.map((_, slot) => ({ slot, delay: 0, mode: "" })));

  useEffect(() => {
    if (!active) return;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    const advance = () => {
      const [front, ...rest] = order.current;
      order.current = [...rest, front];
      // The front page drops away, the others move up one place, then it comes back at the end
      setCards((old) => old.map((c, i) => (i === front ? { ...c, mode: "exit" } : c)));
      later(() => setCards((old) => old.map((c, i) => (i === front ? c : { slot: rest.indexOf(i), delay: rest.indexOf(i) * 60, mode: "" }))), 280);
      later(() => {
        setCards((old) => old.map((c, i) => (i === front ? { slot: pages.length - 1, delay: 0, mode: "still" } : c)));
        later(() => setCards((old) => old.map((c, i) => (i === front ? { ...c, mode: "" } : c))), 40);
      }, 660);
      later(advance, 2600);
    };
    later(advance, 2000);
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [active, pages.length]);

  return (
    <Board>
      {pages.map((title, i) => {
        const { slot, delay, mode } = cards[i];
        const exit = mode === "exit";
        return (
          <div
            key={title}
            className="absolute left-0 top-0 h-[235px] w-[400px] overflow-hidden rounded-[10px] bg-white"
            style={{
              zIndex: exit ? 10 : pages.length - slot,
              transform: exit ? "translate3d(-4px, 480px, 0) rotate(-2.5deg)" : `translate3d(${48 + 44 * slot}px, ${190 - 70 * slot}px, 0)`,
              transition: mode === "still" ? "none" : exit ? "transform 0.62s cubic-bezier(0.55,0,1,0.45)" : `transform 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
              boxShadow: "0 1px 2px rgba(31,35,40,0.06), 0 8px 24px -12px rgba(31,35,40,0.18)",
            }}
          >
            <div className="flex items-center gap-2 px-4 pt-3">
              <span className="size-[10px] rounded-[3px]" style={{ background: tone.ink }} />
              <span className="h-[5px] w-10 rounded-full bg-[#eceae6]" />
              <span className="h-[5px] w-8 rounded-full bg-[#eceae6]" />
              <span className="h-[5px] w-9 rounded-full bg-[#eceae6]" />
              <span className="ml-auto h-[16px] w-[64px] rounded-full" style={{ background: tone.soft }} />
            </div>
            <div className="flex gap-4 px-4 pt-5">
              <div className="min-w-0 flex-1">
                <p className="font-display text-[26px] leading-[1.05] text-[#1f2328]">{title}</p>
                <span className="mt-3 block h-[5px] w-[92%] rounded-full bg-[#eceae6]" />
                <span className="mt-2 block h-[5px] w-[80%] rounded-full bg-[#eceae6]" />
                <span className="mt-2 block h-[5px] w-[64%] rounded-full bg-[#eceae6]" />
                <span className="mt-4 inline-flex h-[18px] items-center rounded-full px-2.5 text-[10px] font-medium" style={{ background: tone.soft, color: tone.deep }}>
                  {art.chip ?? "Clear answer"}
                </span>
              </div>
              <div className="h-[150px] w-[130px] shrink-0 rounded-[8px]" style={{ background: tone.bg }} />
            </div>
          </div>
        );
      })}
    </Board>
  );
}

/* ---------- Measured every month: each place checked again, month after month ---------- */

const PLACES = ["ChatGPT", "Google", "Claude", "Perplexity"];

function Monthly({ tone, active, art }: { tone: Tone; active: boolean; art: Art }) {
  const rows = art.items ?? PLACES;
  const counter = art.counter ?? "Month";
  const [month, setMonth] = useState(1);
  const [checked, setChecked] = useState(rows.length);

  useEffect(() => {
    if (!active) return;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    const run = () => {
      setChecked(0);
      rows.forEach((_, i) => later(() => setChecked(i + 1), 700 + i * 550));
      later(() => {
        setMonth((m) => (m % 12) + 1);
        run();
      }, 700 + rows.length * 550 + 1900);
    };
    later(run, 800);
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [active, rows]);

  return (
    <Board>
      <div className="absolute left-[96px] top-[52px] w-[380px] rounded-[14px] bg-white px-6 py-5" style={{ boxShadow: "0 1px 2px rgba(31,35,40,0.06), 0 10px 30px -14px rgba(31,35,40,0.2)" }}>
        <div className="flex items-center justify-between">
          <p className="text-[15px] font-semibold text-[#1f2328]">{art.title ?? "Visibility check"}</p>
          {counter && (
            <span className="inline-flex h-[24px] items-center rounded-full px-3 text-[12px] font-medium tabular-nums" style={{ background: tone.soft, color: tone.deep }}>
              {counter} {month}
            </span>
          )}
        </div>
        <ul className="mt-4 flex flex-col gap-2.5">
          {rows.map((p, i) => {
            const done = i < checked;
            return (
              <li key={p} className="flex h-[40px] items-center justify-between rounded-[10px] px-3.5" style={{ background: "#f7f5f1" }}>
                <span className="text-[14px] text-[#1f2328]">{p}</span>
                <span
                  className="flex size-[22px] items-center justify-center rounded-full transition-[background-color,opacity] duration-500"
                  style={{ background: done ? tone.ink : "#e6e3de", opacity: done ? 1 : 0.7 }}
                >
                  <Check className="size-3.5 text-white" strokeWidth={2.4} style={{ opacity: done ? 1 : 0, transition: "opacity 0.4s ease" }} />
                </span>
              </li>
            );
          })}
        </ul>
        {/* The months of the year, filled as they pass */}
        {counter && (
          <div className="mt-5 flex gap-1.5" aria-hidden>
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className="h-[6px] flex-1 rounded-full transition-colors duration-700" style={{ background: i < month ? tone.ink : "#ebe8e3" }} />
            ))}
          </div>
        )}
      </div>
    </Board>
  );
}

/* ---------- A conversation: the visitor asks, the answer comes in your voice, then the next step ---------- */

const ASKS = ["Do you work with founders like me?"];

function Chat({ tone, active, art }: { tone: Tone; active: boolean; art: Art }) {
  const asks = art.items ?? ASKS;
  const [n, setN] = useState(0);
  const [stage, setStage] = useState(3); // 1 the question, 2 the answer, 3 the button. Still: all shown

  useEffect(() => {
    if (!active) return;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    const run = (k: number) => {
      setN(k);
      setStage(0);
      later(() => setStage(1), 300);
      later(() => setStage(2), 1300);
      later(() => setStage(3), 2200);
      later(() => run(k + 1), 5200);
    };
    later(() => run(1), 1400);
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [active]);

  const show = (at: number) => ({
    opacity: stage >= at ? 1 : 0,
    transform: stage >= at ? "none" : "translate3d(0, 8px, 0)",
    transition: "opacity 0.5s ease, transform 0.5s cubic-bezier(0.16,1,0.3,1)",
  });

  return (
    <Board>
      <div className="absolute left-[66px] top-[44px] w-[440px] rounded-[16px] bg-white px-6 py-5" style={{ boxShadow: "0 1px 2px rgba(31,35,40,0.06), 0 10px 30px -14px rgba(31,35,40,0.2)" }}>
        <div className="flex items-center gap-2">
          <span className="size-[10px] rounded-[3px]" style={{ background: tone.ink }} />
          <span className="h-[5px] w-12 rounded-full bg-[#eceae6]" />
          <span className="h-[5px] w-9 rounded-full bg-[#eceae6]" />
        </div>
        <div className="mt-6 flex justify-end" style={show(1)}>
          <p className="max-w-[300px] rounded-[14px] rounded-br-[4px] bg-[#f3f1ed] px-4 py-3 text-[15px] leading-[22px] text-[#1f2328]">{asks[n % asks.length]}</p>
        </div>
        <div className="mt-5 max-w-[320px] rounded-[14px] rounded-bl-[4px] px-4 py-3.5" style={{ ...show(2), background: tone.soft }}>
          <span className="block h-[6px] w-[92%] rounded-full bg-white/80" />
          <span className="mt-2 block h-[6px] w-[78%] rounded-full bg-white/80" />
          <span className="mt-2 block h-[6px] w-[60%] rounded-full bg-white/80" />
          {art.chip && (
            <span className="mt-3 inline-flex h-[22px] items-center rounded-full bg-white px-2.5 text-[11px] font-medium" style={{ color: tone.deep }}>
              {art.chip}
            </span>
          )}
        </div>
        {art.center && (
          <span className="mt-5 inline-flex h-[40px] items-center rounded-full px-5 text-[14px] font-semibold text-white" style={{ ...show(3), background: tone.deep }}>
            {art.center}
          </span>
        )}
      </div>
    </Board>
  );
}

/* ---------- The card ---------- */

// The stepped edge between the picture and the words: 1 is a square in the card colour. The squares scale with the card
const PIXELS = [
  [0, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0],
  [1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1],
];

function Card({ card }: { card: EngineCard }) {
  const ref = useRef<HTMLElement>(null);
  const active = useActive(ref);
  const tone = TONES[card.tone];
  const Icon = card.icon ? ICON_SET[card.icon] : ICONS[card.graphic];
  const art = card.art ?? {};
  return (
    <article
      ref={ref}
      className="group relative overflow-hidden rounded-[20px] transition-colors duration-200 hover:!bg-white"
      style={{ background: CARD }}
    >
      <div
        aria-hidden
        className="relative aspect-[572/454] overflow-hidden [container-type:inline-size]"
        style={{
          backgroundColor: tone.bg,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.55) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "16px 16px, 16px 16px, 96px 96px, 96px 96px",
        }}
      >
        {card.graphic === "answers" && <Answers tone={tone} active={active} art={art} />}
        {card.graphic === "pages" && <Pages tone={tone} active={active} art={art} />}
        {card.graphic === "monthly" && <Monthly tone={tone} active={active} art={art} />}
        {card.graphic === "chat" && <Chat tone={tone} active={active} art={art} />}
        <div className="pointer-events-none absolute bottom-0 left-0 z-20">
          {PIXELS.map((row, r) => (
            <div key={r} className="flex h-[4.2cqw]">
              {row.map((on, c) => (
                <span key={c} className={`size-[4.2cqw] shrink-0 transition-colors duration-200 ${on ? "group-hover:!bg-white" : ""}`} style={on ? { background: CARD } : undefined} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="relative px-7 pb-8 pt-6 lg:px-8">
        <span aria-hidden className="flex size-9 items-center justify-center rounded-[10px]" style={{ background: tone.bg, color: tone.deep }}>
          <Icon className="size-[18px]" strokeWidth={1.6} />
        </span>
        <h3 className="mt-4 text-[21px] leading-[28px] tracking-[-0.01em] text-[#1f2328] lg:text-[22px]">{card.title}</h3>
        <p className="mt-2 text-[16px] leading-[25px] text-[#5b5f63] lg:text-[17px] lg:leading-[27px]">{card.text}</p>
      </div>
    </article>
  );
}

export default function ServiceEngine({ engine }: { engine: Engine }) {
  return (
    <div>
      <div className="lg:flex lg:items-end lg:justify-between lg:gap-20">
        <h2 className="font-display text-[34px] leading-[1.1] tracking-[-0.02em] text-[#1f2328] lg:text-[48px]">{engine.title}</h2>
        <p className="mt-4 text-[18px] leading-[28px] text-[#5b5f63] lg:mt-0 lg:max-w-[560px] lg:text-[20px] lg:leading-[31px]">{engine.text}</p>
      </div>
      <div data-reveal="fade" className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-8">
        {engine.cards.map((card) => (
          <Card key={card.title} card={card} />
        ))}
      </div>
    </div>
  );
}
