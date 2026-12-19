"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { ServiceVenn as Venn } from "@/data/service-pages";
import { useLang } from "@/components/i18n/LangProvider";

/**
 * How a service fits together, as three circles. Hover a circle, an overlap or the middle (or tap the buttons under
 * it) and the text beside it explains that part. Dashed arrows run around the circles: the loop the work follows.
 * On first view the circles turn into place and each one is shown once, then it waits for the visitor.
 * Minimal on purpose: thin dotted lines, soft fills, one accent at a time. All text comes from src/data/service-pages.ts.
 */

const R = 100;
const rad = (a: number) => (a * Math.PI) / 180;
/**
 * Every number that comes out of sin, cos or atan2 is rounded to 1/1000 of a unit. The server and the browser can
 * differ in the last digits of these functions, and the drawn paths must be exactly the same on both (hydration).
 */
const fix = (n: number) => Math.round(n * 1000) / 1000;
const polar = (a: number, r: number): [number, number] => [fix(Math.cos(rad(a)) * r), fix(Math.sin(rad(a)) * r)];

// Top left, top right, bottom
const CENTERS = [polar(210, 58), polar(330, 58), polar(90, 58)];
const LABELS = [polar(210, 100), polar(330, 100), polar(90, 98)];
// Where two circles overlap: 0 with 1, 0 with 2, 1 with 2
const PAIRS: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 2],
];
const PAIR_AT: [number, number][] = [
  [0, -67],
  [-60, 40],
  [60, 40],
];
// One arrow around each circle, clockwise. Its step label sits where the arrow points.
const ARCS = [
  { start: 167.5, end: 252.5, label: polar(270, 152) },
  { start: 287.5, end: 372.5, label: polar(30, 152) },
  { start: 47.5, end: 132.5, label: polar(150, 152) },
];
// Three calm greens: one family, so the diagram stays minimal
const COLORS = [
  { stroke: "#7fb52f", fill: "#bcea3e" },
  { stroke: "#4f7d24", fill: "#8bc43d" },
  { stroke: "#a3c96b", fill: "#d8ecb0" },
];
// Light Scandinavian: soft blue, pink and sage
const NORDIC = [
  { stroke: "#7fa3c4", fill: "#cfdeec" },
  { stroke: "#c4909c", fill: "#f0d3da" },
  { stroke: "#8fb178", fill: "#d2e3c3" },
];
const MUTED = "#cfc8bf";

type Active = { kind: "part" | "pair"; i: number } | { kind: "center" } | null;

const circlesOf = (a: Active): number[] =>
  !a ? [] : a.kind === "part" ? [a.i] : a.kind === "pair" ? PAIRS[a.i] : [0, 1, 2];

function arcPath(i: number) {
  const a = ARCS[i];
  const [cx, cy] = CENTERS[i];
  const p0 = polar(a.start, 125);
  const p1 = polar(a.end, 125);
  return `M ${fix(cx + p0[0])} ${fix(cy + p0[1])} A 125 125 0 0 1 ${fix(cx + p1[0])} ${fix(cy + p1[1])}`;
}

/** The arrowhead at the end of an arc, pointing along it */
function arrowHead(i: number) {
  const a = ARCS[i];
  const [cx, cy] = CENTERS[i];
  const p = polar(a.end, 125);
  const q = polar(a.end - 2, 125);
  const x = cx + p[0];
  const y = cy + p[1];
  const ang = Math.atan2(p[1] - q[1], p[0] - q[0]);
  const cos = fix(Math.cos(ang));
  const sin = fix(Math.sin(ang));
  const back = 6.5;
  const side = 3.4;
  const bx = x - cos * back;
  const by = y - sin * back;
  return `M ${fix(x)} ${fix(y)} L ${fix(bx + sin * side)} ${fix(by - cos * side)} L ${fix(bx - sin * side)} ${fix(by + cos * side)} Z`;
}

/** Splits a translated label over the same number of lines as the English, with the lines about equally long */
function balance(s: string, n: number) {
  const words = s.split(" ");
  if (n <= 1 || words.length <= 1) return [s];
  const target = s.length / n;
  const out: string[] = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    // Break before this word when that brings the line closer to the target length and lines are left to fill
    if (cur && out.length < n - 1 && next.length > target && Math.abs(next.length - target) > Math.abs(cur.length - target)) {
      out.push(cur);
      cur = w;
    } else cur = next;
  }
  out.push(cur);
  return out;
}

/** Words in the diagram. The size is in diagram units; kind lets phones show it larger (globals.css .venn-*) */
function Lines({ text, x, y, size, weight, fill, opacity = 1, upper = false, kind }: { text: string; x: number; y: number; size: number; weight: number; fill: string; opacity?: number; upper?: boolean; kind: "label" | "pair" | "step" | "center" }) {
  // The page translation leaves text inside drawings alone, so the diagram translates its own words here
  const { t } = useLang();
  const english = text.split("\n");
  const said = t(english.join(" "));
  const lines = said === english.join(" ") ? english : balance(said, english.length);
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      dominantBaseline="middle"
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      opacity={opacity}
      letterSpacing={upper ? size * 0.12 : 0}
      className={`venn-${kind} transition-[opacity,fill] duration-300`}
    >
      {lines.map((line, i) => (
        <tspan key={i} x={x} dy={i === 0 ? `${(-(lines.length - 1) / 2) * 1.25}em` : "1.25em"}>
          {upper ? line.toUpperCase() : line}
        </tspan>
      ))}
    </text>
  );
}

/** green: the site look. nordic: soft blue and pink and sage, for pages in the light Scandinavian look */
export default function ServiceVenn({ venn, palette = "green", tint }: { venn: Venn; palette?: "green" | "nordic"; tint?: string }) {
  const colors = palette === "nordic" ? NORDIC : COLORS;
  // The label for screen readers joins several parts, so each part is translated on its own
  const { t, lang } = useLang();
  // The arrows and steps take the page tint from its toy (src/data/service-toys.ts) when given
  const accent = tint ?? (palette === "nordic" ? "#4f7396" : "#5b8a1f");
  const pairInk = palette === "nordic" ? "#3f4a55" : "#3d4a2a";
  const ref = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [active, setActive] = useState<Active>(null);
  const [entered, setEntered] = useState(false);
  const touched = useRef(false);

  // First view: the circles turn into place, then each part is shown once in the order of the loop, then the middle
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setEntered(true);
        if (still) return;
        const tour: Active[] = [{ kind: "part", i: 0 }, { kind: "part", i: 1 }, { kind: "part", i: 2 }, { kind: "center" }, null];
        tour.forEach((step, n) => {
          timers.push(
            window.setTimeout(() => {
              if (!touched.current) setActive(step);
            }, 1600 + n * 2600),
          );
        });
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  // Which circles hold the pointer: one is a part, two an overlap, three the middle
  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    const s = svg.current;
    const m = s?.getScreenCTM();
    if (!s || !m) return;
    touched.current = true;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    const inside = CENTERS.map(([cx, cy], i) => (Math.hypot(p.x - cx, p.y - cy) <= R ? i : -1)).filter((i) => i >= 0);
    let next: Active = null;
    if (inside.length === 1) next = { kind: "part", i: inside[0] };
    else if (inside.length === 2) next = { kind: "pair", i: PAIRS.findIndex(([a, b]) => a === inside[0] && b === inside[1]) };
    else if (inside.length === 3) next = { kind: "center" };
    setActive((cur) => (JSON.stringify(cur) === JSON.stringify(next) ? cur : next));
  };

  const lit = circlesOf(active);
  const any = lit.length > 0;
  const part = active?.kind === "part" ? active.i : -1;
  const pair = active?.kind === "pair" ? venn.pairs[active.i] : null;
  // The rows on the left: each part, then all three together
  const rows: { key: string; label: string; text: string; act: Active; dot: string }[] = [
    ...venn.parts.map((p, i) => ({ key: `p${i}`, label: p.label.replace(/\n/g, " "), text: p.text, act: { kind: "part", i } as Active, dot: colors[i].stroke })),
    { key: "c", label: venn.center.label.replace(/\n/g, " "), text: venn.center.text, act: { kind: "center" } as Active, dot: "#1f2328" },
  ];
  // A row is lit when its own area is active, or (for an overlap) when it is one of the two circles
  const rowLit = (r: (typeof rows)[number]) =>
    !!active && (JSON.stringify(r.act) === JSON.stringify(active) || (active.kind === "pair" && r.act?.kind === "part" && PAIRS[active.i].includes(r.act.i)));
  const pick = (act: Active) => {
    touched.current = true;
    setActive(act);
  };

  return (
    <div ref={ref} className="lg:grid lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:items-center lg:gap-[80px]">
      <div>
        <h2 className="font-display text-[34px] leading-[1.1] tracking-[-0.02em] lg:text-[48px]">{venn.title}</h2>
        <p className="mt-4 text-[16px] leading-[26px] text-[#4b4f4a] lg:mt-5 lg:text-[19px] lg:leading-[30px]">{venn.intro}</p>
        {/* Every area with its meaning. Hover or tap a row to light its circle; hovering a circle lights its row */}
        <ul className="mt-7 flex flex-col gap-1 lg:mt-9" onMouseLeave={() => setActive(null)}>
          {rows.map((r) => {
            const on = rowLit(r);
            return (
              <li key={r.key}>
                <button
                  type="button"
                  onMouseEnter={() => pick(r.act)}
                  onFocus={() => pick(r.act)}
                  onClick={() => pick(r.act)}
                  aria-pressed={on}
                  className="flex w-full items-start gap-4 rounded-[14px] px-4 py-3 text-left transition-[background-color,opacity] duration-300 lg:py-3.5"
                  style={{ background: on ? "rgba(255,255,255,0.75)" : "transparent", opacity: any && !on ? 0.45 : 1 }}
                >
                  <span aria-hidden className="mt-[9px] size-2.5 shrink-0 rounded-full" style={{ background: r.dot }} />
                  <span>
                    <span className="block text-[17px] font-medium leading-[26px] text-[#1f2328] lg:text-[19px] lg:leading-[28px]">{r.label}</span>
                    <span className="mt-0.5 block text-[15px] leading-[24px] text-[#5b5f63] lg:text-[16px] lg:leading-[25px]">{r.text}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        {/* Where two circles meet: shown when an overlap is hovered. Fixed height so the page never jumps */}
        <p aria-live="polite" className="mt-3 min-h-[52px] px-4 text-[15px] leading-[24px] text-[#5b5f63] lg:text-[16px] lg:leading-[25px]">
          {pair && (
            <>
              <span className="font-medium text-[#1f2328]">{pair.label.replace(/\n/g, " ")}. </span>
              {pair.text}
            </>
          )}
        </p>
      </div>

      <div className="mx-auto mt-10 w-full max-w-[780px] lg:mt-0">
        <svg
          ref={svg}
          viewBox="-195 -172 390 350"
          role="img"
          aria-label={`${t(venn.title)}. ${venn.parts.map((p) => t(p.label.replace(/\n/g, " "))).join(lang === "sv" ? " och " : " and ")} ${lang === "sv" ? "möts i" : "meet in"} ${t(venn.center.label.replace(/\n/g, " "))}.`}
          onPointerMove={onMove}
          onPointerDown={onMove}
          onPointerLeave={() => setActive(null)}
          className="block h-auto w-full touch-manipulation select-none"
        >
          {/* The circles turn into place on first view */}
          <g
            style={{
              transformBox: "view-box",
              transformOrigin: "0px 0px",
              transform: entered ? "rotate(0deg) scale(1)" : "rotate(-50deg) scale(0.82)",
              opacity: entered ? 1 : 0,
              transition: "transform 1.4s cubic-bezier(0.22,1,0.36,1), opacity 0.8s ease",
            }}
          >
            {CENTERS.map(([cx, cy], i) => {
              const on = lit.includes(i);
              const muted = any && !on;
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={R}
                  fill={colors[i].fill}
                  fillOpacity={on ? 0.3 : muted ? 0.05 : 0.12}
                  stroke={muted ? MUTED : colors[i].stroke}
                  strokeWidth={0.9}
                  strokeDasharray={on ? undefined : "1.6 2.6"}
                  className={`transition-[fill-opacity,stroke] duration-500 ${on ? "" : i === 1 ? "venn-dash-rev" : "venn-dash"}`}
                />
              );
            })}
          </g>

          {/* The loop: one dashed arrow by each circle, with its step */}
          {ARCS.map((a, i) => {
            const on = part === i;
            return (
              <g key={i} style={{ opacity: entered ? 1 : 0, transition: `opacity 0.7s ease ${0.9 + i * 0.15}s` }}>
                <path d={arcPath(i)} fill="none" stroke={on ? accent : "#b8b1aa"} strokeWidth={0.9} strokeDasharray="3 3" className="venn-march transition-[stroke] duration-300" />
                <path d={arrowHead(i)} fill={on ? accent : "#b8b1aa"} className="transition-[fill] duration-300" />
                <circle cx={fix(CENTERS[i][0] + polar(a.start, 125)[0])} cy={fix(CENTERS[i][1] + polar(a.start, 125)[1])} r={2.2} fill={on ? accent : "#b8b1aa"} />
                {on && (
                  <circle r={2.6} fill={accent}>
                    <animateMotion dur="2.4s" repeatCount="indefinite" path={arcPath(i)} />
                  </circle>
                )}
                <Lines text={venn.steps[i]} x={a.label[0]} y={a.label[1]} size={6.2} weight={600} fill={on ? accent : "#8a847e"} upper kind="step" />
              </g>
            );
          })}

          {/* Words: each circle, each overlap (shown when one of its circles is lit) and the middle */}
          <g style={{ opacity: entered ? 1 : 0, transition: "opacity 0.8s ease 0.5s" }}>
            {LABELS.map(([x, y], i) => (
              <Lines key={i} text={venn.parts[i].label} x={x} y={y} size={11} weight={lit.includes(i) ? 600 : 400} fill="#0a0a0a" opacity={any && !lit.includes(i) ? 0.4 : 1} kind="label" />
            ))}
            {PAIR_AT.map(([x, y], i) => {
              const [a, b] = PAIRS[i];
              const near = lit.includes(a) || lit.includes(b);
              const exact = active?.kind === "pair" && active.i === i;
              return <Lines key={i} text={venn.pairs[i].label} x={x} y={y} size={6.4} weight={exact ? 600 : 400} fill={pairInk} opacity={exact ? 1 : near ? 0.7 : 0} kind="pair" />;
            })}
            <Lines text={venn.center.label} x={0} y={3} size={10} weight={600} fill="#0a0a0a" opacity={any && active?.kind !== "center" ? 0.55 : 1} kind="center" />
          </g>
        </svg>
      </div>
    </div>
  );
}
