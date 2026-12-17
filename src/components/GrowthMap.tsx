"use client";

import { useEffect, useRef, useState } from "react";
import {
  CalendarCheck,
  CalendarDays,
  MessageSquareText,
  RefreshCw,
  Search,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

/**
 * The AI Growth System as a small map: where people come from (Google and ChatGPT) on the left, what the system does
 * for them (replies and booking) on the right, the system itself in the middle, and the three parts of the offer below.
 * Thin lines join everything; a soft green light runs along them, in from the left, then out to the right and down
 * into the cards. Hovering a pill or a card lights up its own line.
 * The lines are measured from the real elements, so they always meet them; below 1280px (lg) the map stacks and the lines
 * are hidden. Visible copy follows the site rule: no commas, dashes, quotation marks or exclamation marks.
 */

type Pill = { id: string; icon: LucideIcon; label: string };
type Card = {
  id: string;
  icon: LucideIcon;
  title: string;
  text: string;
  color: string;
  hover: string;
  mock: "search" | "calendar" | "analytics";
};

const LEFT: Pill[] = [
  { id: "p0", icon: Search, label: "Google Search" },
  { id: "p1", icon: Sparkles, label: "ChatGPT" },
];
const RIGHT: Pill[] = [
  { id: "p2", icon: MessageSquareText, label: "24/7 AI Replies" },
  { id: "p3", icon: CalendarDays, label: "Calendar Booking" },
];
const CARDS: Card[] = [
  {
    id: "c0",
    icon: Search,
    title: "Get Found",
    text: "Show up on Google and ChatGPT when your future clients search for help.",
    color: "#e8f0fa",
    hover: "#dde8f6",
    mock: "search",
  },
  {
    id: "c1",
    icon: CalendarCheck,
    title: "Answer and Book",
    text: "Your AI answers visitors at any hour and books the right calls.",
    color: "#e9f5dc",
    hover: "#deefcc",
    mock: "calendar",
  },
  {
    id: "c2",
    icon: RefreshCw,
    title: "We Run It",
    text: "We set it up and train your team and improve it every month.",
    color: "#fbf3d9",
    hover: "#f6ebc6",
    mock: "analytics",
  },
];

// The green W mark from the logo (same parts as the navbar), scaled to 30px tall
const MARK = [
  { src: "logo-3b522", l: 8.67, t: 25.35, w: 19.95, h: 49.65 },
  { src: "logo-23ded", l: 0.03, t: 25.33, w: 14.1, h: 25.61 },
  { src: "logo-90ae2", l: 4.06, t: 25.35, w: 17.32, h: 37.6 },
];
const MARK_SCALE = 30 / 49.67;

type Line = { id: string; d: string; dir: "in" | "out" };
type Box = { l: number; r: number; t: number; b: number; cx: number; cy: number };

const WIDE = 1280; // the map layout starts at lg (1280px), where the page is the 1920px canvas scaled to fit
const R = 20; // corner radius of the lines

export default function GrowthMap() {
  const wrap = useRef<HTMLDivElement>(null);
  const node = useRef<HTMLDivElement>(null);
  const parts = useRef<Record<string, HTMLElement | null>>({});
  const [lines, setLines] = useState<Line[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const draw = () => {
      if (window.innerWidth < WIDE || !node.current) {
        setLines([]);
        return;
      }
      const o = el.getBoundingClientRect();
      // The desktop canvas is zoomed: measure on screen, then turn back into the canvas's own pixels
      const k = el.offsetWidth ? o.width / el.offsetWidth : 1;
      const box = (e: Element): Box => {
        const b = e.getBoundingClientRect();
        return {
          l: (b.left - o.left) / k,
          r: (b.right - o.left) / k,
          t: (b.top - o.top) / k,
          b: (b.bottom - o.top) / k,
          cx: ((b.left + b.right) / 2 - o.left) / k,
          cy: ((b.top + b.bottom) / 2 - o.top) / k,
        };
      };
      const get = (id: string) => {
        const e = parts.current[id];
        return e ? box(e) : null;
      };
      const n = box(node.current);
      const out: Line[] = [];

      // Left pills: out to a bracket halfway to the node, then in along the node's middle
      const left = LEFT.map((p) => get(p.id));
      const bx = left.every(Boolean) ? (Math.max(...left.map((p) => p!.r)) + n.l) / 2 : 0;
      LEFT.forEach((p, i) => {
        const b = left[i];
        if (!b) return;
        const dy = n.cy - b.cy;
        const r = Math.min(R, Math.abs(dy) / 2, bx - b.r);
        const d =
          Math.abs(dy) < 1
            ? `M${b.r},${b.cy} H${n.l}`
            : dy > 0
              ? `M${b.r},${b.cy} H${bx - r} A${r},${r} 0 0 1 ${bx},${b.cy + r} V${n.cy - r} A${r},${r} 0 0 0 ${bx + r},${n.cy} H${n.l}`
              : `M${b.r},${b.cy} H${bx - r} A${r},${r} 0 0 0 ${bx},${b.cy - r} V${n.cy + r} A${r},${r} 0 0 1 ${bx + r},${n.cy} H${n.l}`;
        out.push({ id: p.id, d, dir: "in" });
      });

      // Right pills: out of the node to a bracket, then on to each pill
      const right = RIGHT.map((p) => get(p.id));
      const bx2 = right.every(Boolean) ? (n.r + Math.min(...right.map((p) => p!.l))) / 2 : 0;
      RIGHT.forEach((p, i) => {
        const b = right[i];
        if (!b) return;
        const dy = b.cy - n.cy;
        const r = Math.min(R, Math.abs(dy) / 2, b.l - bx2);
        const d =
          Math.abs(dy) < 1
            ? `M${n.r},${n.cy} H${b.l}`
            : dy < 0
              ? `M${n.r},${n.cy} H${bx2 - r} A${r},${r} 0 0 0 ${bx2},${n.cy - r} V${b.cy + r} A${r},${r} 0 0 1 ${bx2 + r},${b.cy} H${b.l}`
              : `M${n.r},${n.cy} H${bx2 - r} A${r},${r} 0 0 1 ${bx2},${n.cy + r} V${b.cy - r} A${r},${r} 0 0 0 ${bx2 + r},${b.cy} H${b.l}`;
        out.push({ id: p.id, d, dir: "out" });
      });

      // Down into the cards: one line straight down, two that branch left and right
      const cards = CARDS.map((c) => get(c.id));
      const top = cards[1]?.t ?? n.b + 80;
      const yb = n.b + (top - n.b) * 0.55;
      CARDS.forEach((c, i) => {
        const b = cards[i];
        if (!b) return;
        const dx = b.cx - n.cx;
        const r = Math.min(R, yb - n.b, b.t - yb, Math.abs(dx) / 2);
        const d =
          Math.abs(dx) < 1
            ? `M${n.cx},${n.b} V${b.t}`
            : dx < 0
              ? `M${n.cx},${n.b} V${yb - r} A${r},${r} 0 0 1 ${n.cx - r},${yb} H${b.cx + r} A${r},${r} 0 0 0 ${b.cx},${yb + r} V${b.t}`
              : `M${n.cx},${n.b} V${yb - r} A${r},${r} 0 0 0 ${n.cx + r},${yb} H${b.cx - r} A${r},${r} 0 0 1 ${b.cx},${yb + r} V${b.t}`;
        out.push({ id: c.id, d, dir: "out" });
      });

      setSize({ w: el.offsetWidth, h: el.offsetHeight });
      setLines(out);
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    if (node.current) ro.observe(node.current);
    document.fonts?.ready.then(draw);
    window.addEventListener("resize", draw);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", draw);
    };
  }, []);

  const hover = (id: string) => ({
    onMouseEnter: () => setActive(id),
    onMouseLeave: () => setActive((a) => (a === id ? null : a)),
  });
  const ref = (id: string) => (e: HTMLElement | null) => {
    parts.current[id] = e;
  };

  const pill = (p: Pill) => {
    const Icon = p.icon;
    return (
      <div
        key={p.id}
        ref={ref(p.id)}
        {...hover(p.id)}
        className="gs-pill flex min-h-14 w-full items-center gap-2 rounded-full border border-black/[0.06] bg-[#fbfaf6] px-4 py-2 text-[14px] leading-[18px] text-[#0a0a0a] shadow-[0_10px_26px_-14px_rgba(30,30,20,0.28)] sm:gap-3 sm:px-5 sm:text-[17px] lg:h-[64px] lg:min-h-0 lg:w-[330px] lg:gap-3.5 lg:px-7 lg:py-0 lg:text-[21px] lg:leading-none"
      >
        <Icon className="size-4 shrink-0 sm:size-5 lg:size-[22px]" strokeWidth={1.5} aria-hidden />
        <span>{p.label}</span>
      </div>
    );
  };

  return (
    <div data-reveal="fade" className="mt-12 lg:mt-[64px]">
      <div ref={wrap} className="relative">
        {lines.length > 0 && (
          <svg
            aria-hidden
            className="pointer-events-none absolute inset-0 hidden lg:block"
            width={size.w}
            height={size.h}
            viewBox={`0 0 ${size.w} ${size.h}`}
            fill="none"
          >
            <defs>
              <filter id="gs-glow" filterUnits="userSpaceOnUse" x="0" y="0" width={size.w} height={size.h}>
                <feGaussianBlur stdDeviation="3" />
              </filter>
            </defs>
            {lines.map((l) => (
              <path key={l.id} d={l.d} className={`gs-line${active === l.id ? " is-on" : ""}`} />
            ))}
            {lines.map((l) => (
              <path key={`g${l.id}`} d={l.d} pathLength={100} filter="url(#gs-glow)" className={`gs-flow gs-glow gs-flow-${l.dir}`} />
            ))}
            {lines.map((l) => (
              <path key={`f${l.id}`} d={l.d} pathLength={100} className={`gs-flow gs-flow-${l.dir}`} />
            ))}
          </svg>
        )}

        {/* Top row: sources, the system, what it does */}
        <div className="relative grid gap-3 lg:grid-cols-[minmax(0,1fr)_150px_auto_150px_minmax(0,1fr)] lg:items-center lg:gap-0">
          {/* The pills keep their outer edges on the outer edges of the cards below */}
          <div className="order-2 grid grid-cols-2 gap-3 lg:order-none lg:col-start-1 lg:flex lg:flex-col lg:items-start lg:gap-4">
            {LEFT.map(pill)}
          </div>
          <div className="order-1 mb-3 flex justify-center lg:order-none lg:col-start-3 lg:mb-0">
            <div
              ref={node}
              className="gs-node flex h-[64px] items-center gap-3.5 rounded-full bg-[#1c1c1a] px-7 text-white lg:h-[80px] lg:gap-4 lg:px-10"
            >
              <span aria-hidden className="relative block shrink-0 lg:[zoom:1.1]" style={{ width: 29 * MARK_SCALE, height: 30 }}>
                {MARK.map((m) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={m.src}
                    src={`/assets/nav/${m.src}.svg`}
                    alt=""
                    className="absolute max-w-none"
                    style={{
                      left: m.l * MARK_SCALE,
                      top: (m.t - 25.33) * MARK_SCALE,
                      width: m.w * MARK_SCALE,
                      height: m.h * MARK_SCALE,
                    }}
                  />
                ))}
              </span>
              <span className="whitespace-nowrap font-display text-[22px] leading-none tracking-[-0.01em] lg:text-[30px]">
                The AI Growth System
              </span>
            </div>
          </div>
          <div className="order-3 grid grid-cols-2 gap-3 lg:order-none lg:col-start-5 lg:flex lg:flex-col lg:items-end lg:gap-4">
            {RIGHT.map(pill)}
          </div>
        </div>

        {/* The three parts of the offer */}
        <ul className="relative mt-6 grid gap-4 lg:mt-[84px] lg:grid-cols-3 lg:gap-6">
          {CARDS.map((c) => {
            const Icon = c.icon;
            return (
              <li
                key={c.id}
                ref={ref(c.id)}
                {...hover(c.id)}
                style={{ ["--card" as string]: c.color, ["--tint" as string]: c.hover }}
                className="tint-card group relative flex min-h-[200px] overflow-hidden rounded-[20px] border border-[#fbfef3] bg-[var(--card)] lg:min-h-[230px] lg:rounded-[24px]"
              >
                <div className="relative z-10 flex w-[60%] flex-col px-6 py-7 lg:w-[66%] lg:px-8 lg:py-8">
                  <Icon className="size-[28px] text-[#0a0a0a] lg:size-[32px]" strokeWidth={1.3} aria-hidden />
                  <h3 className="mt-5 font-serif text-[26px] font-medium leading-[1.1] tracking-[-0.012em] lg:mt-6 lg:whitespace-nowrap lg:text-[30px]">
                    {c.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[22px] text-black/75 lg:mt-3 lg:max-w-[270px] lg:text-[17px] lg:leading-[26px]">{c.text}</p>
                </div>
                <div
                  aria-hidden
                  className="pointer-events-none absolute bottom-0 right-0 top-[34px] w-[38%] max-w-[240px] overflow-hidden rounded-tl-[10px] border-l border-t border-black/[0.06] bg-white shadow-[0_12px_30px_-12px_rgba(30,30,20,0.25)] lg:top-[40px] lg:w-[30%] lg:max-w-none lg:rounded-tl-[14px]"
                >
                  <div className="h-full lg:[zoom:1.1]">
                    {c.mock === "search" ? <SearchMock /> : c.mock === "calendar" ? <CalendarMock /> : <AnalyticsMock />}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/* Small pictures of the product inside each card: decoration only, so they stay simple and hidden from screen readers */

const Bar = ({ w, c = "bg-black/10" }: { w: string; c?: string }) => (
  <span className={`block h-[3px] rounded-full ${c}`} style={{ width: w }} />
);

function SearchMock() {
  return (
    <div className="flex h-full flex-col gap-2 p-3">
      <p className="text-[9px] font-medium text-black/70">Google Search</p>
      <div className="flex h-[14px] items-center gap-1 rounded-full border border-black/10 px-1.5">
        <Search className="size-2 text-black/40" strokeWidth={2} />
        <Bar w="45%" c="bg-black/15" />
      </div>
      <div className="rounded-[5px] bg-[#f4fae8] p-1.5 ring-1 ring-[#bcea3e]">
        <p className="text-[8px] font-semibold leading-none text-[#3c6a12]">Your business</p>
        <div className="mt-1.5 space-y-[3px]">
          <Bar w="85%" c="bg-[#8bc43d]/60" />
          <Bar w="60%" c="bg-[#8bc43d]/40" />
        </div>
      </div>
      <div className="flex items-center gap-1 text-[8px] leading-none text-black/60">
        <Sparkles className="size-2.5" strokeWidth={1.75} />
        ChatGPT
      </div>
      <div className="space-y-[3px]">
        <Bar w="80%" />
        <Bar w="65%" />
        <Bar w="72%" />
      </div>
    </div>
  );
}

function CalendarMock() {
  const days = [
    { d: "Mon", blocks: [{ t: 8, h: 14, c: "bg-[#dbe7f6]" }, { t: 40, h: 12, c: "bg-black/[0.06]" }] },
    { d: "Tue", blocks: [{ t: 18, h: 20, c: "bg-[#bcea3e]", label: true }, { t: 50, h: 10, c: "bg-[#dbe7f6]" }] },
    { d: "Wed", blocks: [{ t: 4, h: 10, c: "bg-black/[0.06]" }, { t: 30, h: 16, c: "bg-[#fbe9b8]" }] },
  ];
  return (
    <div className="flex h-full flex-col p-3">
      <p className="text-[9px] font-medium text-black/70">Calendar</p>
      <div className="mt-2 grid flex-1 grid-cols-3 gap-1">
        {days.map((day) => (
          <div key={day.d} className="flex flex-col">
            <p className="text-[7px] text-black/45">{day.d}</p>
            <div className="relative mt-1 flex-1 rounded-[3px] bg-black/[0.025]">
              {day.blocks.map((b, i) => (
                <span
                  key={i}
                  className={`absolute inset-x-[2px] rounded-[3px] ${b.c} ${"label" in b ? "gs-booked" : ""}`}
                  style={{ top: `${b.t}%`, height: `${b.h}%` }}
                >
                  {"label" in b && (
                    <span className="block truncate px-[3px] pt-[2px] text-[6px] font-semibold leading-tight text-[#0a0a0a]">
                      Booked call
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnalyticsMock() {
  return (
    <div className="flex h-full flex-col p-3">
      <p className="text-[9px] font-medium text-black/70">Analytics</p>
      <p className="mt-2 text-[7px] text-black/45">Visitors</p>
      <svg viewBox="0 0 100 34" preserveAspectRatio="none" className="mt-1 h-[34px] w-full">
        <defs>
          <linearGradient id="gs-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcea3e" stopOpacity="0.55" />
            <stop offset="1" stopColor="#bcea3e" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 30 L12 26 L24 27 L36 21 L48 22 L60 15 L72 16 L84 9 L100 4 L100 34 L0 34 Z" fill="url(#gs-area)" />
        <path
          d="M0 30 L12 26 L24 27 L36 21 L48 22 L60 15 L72 16 L84 9 L100 4"
          fill="none"
          stroke="#8bc43d"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <p className="mt-2 text-[7px] text-black/45">Booked calls</p>
      <div className="mt-1 flex h-[26px] items-end gap-[3px]">
        {[30, 42, 38, 55, 62, 70, 84, 100].map((h, i) => (
          <span key={i} className="flex-1 rounded-t-[2px] bg-[#8bc43d]/70" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}
