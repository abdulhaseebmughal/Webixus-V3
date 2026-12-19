"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp } from "@/components/icons";
import HeroToy from "@/components/HeroToy";
import { ASK_BOX_ID, ToyGlyph } from "@/components/ServiceToy";
import BotChat, { type ChatOrigin } from "@/components/BotChat";
import { useLang } from "@/components/i18n/LangProvider";
import type { BotLook } from "@/data/page-bots";
import type { HeroDemo } from "@/data/service-pages";
import { DEFAULT_ACCENT, type Accent } from "@/data/service-toys";

/**
 * The light Scandinavian hero of a service page. On cloud: the service name, its line, and an ask box that shows the
 * questions buyers put to AI, one after another. Its button starts the Free Growth Check. Two soft grid cubes turn
 * slowly on the sides. Below, in the dark green of the site, a small AI answer plays out the same question, with the
 * service's own fuzzy toy on the right: the AI trained on this service (src/components/HeroToy.tsx). Calm motion only, and only while it is on screen. All words come from
 * src/data/service-pages.ts.
 */

type Props = {
  title: string;
  text: string;
  asks: string[];
  /** The demo under the ask box. Default: the AI tools with your name in the answer */
  demo?: HeroDemo;
  bot: BotLook;
  cta: string;
  /** A booking link instead of the Free Growth Check dialog, when one is set */
  href?: string;
  /** The page tint from its toy (src/data/service-toys.ts): the cubes and the frame of the answer demo */
  accent?: Accent;
};

const DEMO: HeroDemo = {
  tabs: ["ChatGPT", "Google", "Claude", "Perplexity"],
  lead: "A few names people trust for this",
  rows: ["", "Your name", ""],
  mark: 1,
  hint: "This is what your buyers ask AI",
};
const TYPE_MS = 38; // per letter
const CYCLE = 7200; // one question from typing to the next

const FACES = [
  { t: "translateZ(140px)", shade: 1 },
  { t: "rotateY(180deg) translateZ(140px)", shade: 0.94 },
  { t: "rotateY(90deg) translateZ(140px)", shade: 0.88 },
  { t: "rotateY(-90deg) translateZ(140px)", shade: 0.95 },
  { t: "rotateX(90deg) translateZ(140px)", shade: 1.05 },
  { t: "rotateX(-90deg) translateZ(140px)", shade: 0.84 },
];

/** A soft cube of graph paper that turns slowly. Decoration only */
function Cube({ side, color }: { side: "left" | "right"; color: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute top-[560px] z-0 hidden size-[460px] lg:block ${side === "left" ? "-left-[60px]" : "-right-[60px]"}`}
      style={{ perspective: "1600px" }}
    >
      <div className={`nordic-cube absolute left-1/2 top-1/2 ${side === "right" ? "nordic-cube-rev" : ""}`} style={{ transformStyle: "preserve-3d" }}>
        {FACES.map((f) => (
          <i
            key={f.t}
            className="absolute left-[-140px] top-[-140px] block size-[280px]"
            style={{
              transform: f.t,
              backgroundColor: color,
              backgroundImage: "linear-gradient(90deg, rgba(255,255,255,0.85) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.85) 1px, transparent 1px)",
              backgroundSize: "23.33px 100%, 100% 23.33px",
              boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.9)",
              filter: `brightness(${f.shade})`,
              backfaceVisibility: "hidden",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function NordicHero({ title, text, asks, demo = DEMO, bot, cta, href, accent = DEFAULT_ACCENT }: Props) {
  const ref = useRef<HTMLElement>(null);
  // The question is typed letter by letter, so it is translated before it is typed (the page wide translation only sees whole text)
  const { t } = useLang();
  const [i, setI] = useState(0); // which question
  const [typed, setTyped] = useState(Infinity); // the first question shows in full
  const [answer, setAnswer] = useState(3); // answer rows shown
  const [value, setValue] = useState("");
  // While the cursor is in the box the hint under it says what to do (it otherwise describes the demo)
  const [focused, setFocused] = useState(false);
  // A typed question goes to this page's AI: its chat opens and answers it
  const [asked, setAsked] = useState<{ q: string; from?: ChatOrigin } | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const closeChat = useCallback(() => setAsked(null), []);
  const send = () => {
    const q = value.trim();
    if (!q) return;
    // The chat grows out of this box, so it starts from the box's place and size
    const r = boxRef.current?.getBoundingClientRect();
    setAsked({ q, from: r ? { left: r.left, top: r.top, width: r.width, height: r.height } : undefined });
    setValue("");
  };

  // One question at a time: it types into the demo, the answer appears, then the next question
  useEffect(() => {
    const el = ref.current;
    if (!el || asks.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    let running = false;
    const clear = () => {
      timers.forEach((t) => window.clearTimeout(t));
      timers.length = 0;
    };
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    const play = (n: number) => {
      const q = t(asks[n % asks.length]);
      setI(n);
      setTyped(0);
      setAnswer(0);
      for (let c = 1; c <= q.length; c++) later(() => setTyped(c), c * TYPE_MS);
      const done = q.length * TYPE_MS;
      [0, 1, 2].forEach((r) => later(() => setAnswer(r + 1), done + 500 + r * 320));
      later(() => play(n + 1), CYCLE);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        later(() => play(1), 2600);
      } else if (!entry.isIntersecting && running) {
        running = false;
        clear();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clear();
    };
  }, [asks, t]);

  const q = t(asks[i % asks.length] ?? "");
  const tool = demo.tabs[i % demo.tabs.length];

  return (
    <section ref={ref} data-tour="hero" className="relative overflow-hidden bg-[#f3f1ed] px-6 pb-16 pt-[88px] md:px-10 lg:px-[120px] lg:pb-[40px] lg:pt-[110px]">
      {/* A faint graph paper, like the cards further down */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.75) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.75) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "linear-gradient(to bottom, #000 0%, transparent 70%)",
        }}
      />
      <Cube side="left" color={accent.cube} />
      <Cube side="right" color={accent.soft} />

      <div className="relative z-10 mx-auto max-w-[980px] text-center">
        <h1 className="font-display text-[clamp(48px,5vw,96px)] leading-[1.02] tracking-[-0.02em] text-[#1f2328] lg:text-[96px]">{title}</h1>
        <p className="mx-auto mt-6 max-w-[720px] text-balance text-[18px] leading-[28px] text-[#4b5056] lg:mt-7 lg:text-[22px] lg:leading-[33px]">{text}</p>

        {/* The ask box: the questions buyers put to AI. Anyone can type; the button starts the Free Growth Check */}
        {/* While typing the whole box gets a soft lime ring (not an outline around the text field alone) */}
        <div
          ref={boxRef}
          style={{ opacity: asked ? 0 : 1, transition: asked ? "none" : "opacity 200ms ease" }}
          className="relative mx-auto mt-10 w-full max-w-[760px] rounded-[18px] bg-white/90 text-left shadow-[0_1px_2px_rgba(31,35,40,0.05),0_24px_60px_-34px_rgba(31,35,40,0.45)] transition-shadow duration-200 focus-within:ring-2 focus-within:ring-lime/70 lg:mt-12">
          <label htmlFor={ASK_BOX_ID} className="sr-only">
            {demo.hint}
          </label>
          <textarea
            id={ASK_BOX_ID}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            maxLength={300}
            className="block h-[104px] w-full resize-none rounded-t-[18px] bg-transparent px-6 pt-5 text-[17px] leading-[26px] text-[#1f2328] outline-none focus-visible:outline-none"
          />
          {!value && (
            <div aria-hidden className="pointer-events-none absolute left-6 right-6 top-5 h-[26px] overflow-hidden text-[17px] leading-[26px] text-[#8a8f95]">
              <span key={i} className="nordic-ask block truncate">
                {q}
              </span>
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 pb-4">
            <span className="pl-2 text-[14px] text-[#8a8f95]">{value.trim() ? "Press Enter or the arrow and our AI answers" : focused ? "Type your question and our AI answers right here" : demo.hint}</span>
            <div className="flex items-center gap-2">
            {/* Send the question to this page's AI */}
            <button
              type="button"
              onClick={send}
              disabled={!value.trim()}
              aria-label="Ask our AI"
              className="flex size-[46px] items-center justify-center rounded-full bg-lime text-black transition-opacity duration-200 disabled:opacity-35"
            >
              <ArrowUp className="size-5" strokeWidth={2} aria-hidden />
            </button>
            {href ? (
              <a href={href} className="btn-hover inline-flex h-[46px] items-center rounded-[80px] bg-black px-6 text-[15px] font-semibold text-white">
                {cta}
              </a>
            ) : (
              <button type="button" data-growth-check className="btn-hover inline-flex h-[46px] items-center rounded-[80px] bg-black px-6 text-[15px] font-semibold text-white">
                {cta}
              </button>
            )}
            </div>
          </div>
        </div>
        <a href="#what-you-get" className="mt-5 inline-flex items-center gap-1.5 text-[15px] text-[#4b5056] transition-opacity duration-200 hover:opacity-60">
          See how it works
          <ArrowDown className="size-4" strokeWidth={1.6} aria-hidden />
        </a>
      </div>

      {/* The answer demo, in the dark green of the site, with the service toy on the right */}
      <div
        className="relative z-10 mx-auto mt-14 max-w-[1520px] rounded-[28px] p-3 sm:p-5 lg:mt-[72px] lg:p-8"
        style={{
          backgroundColor: accent.soft,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      >
        <div className="relative overflow-hidden rounded-[18px] bg-[#13201a] text-white lg:grid lg:min-h-[540px] lg:grid-cols-[minmax(0,1fr)_42%]">
          <div className="p-6 sm:p-8 lg:p-12">
            {/* The app bar: which AI is being asked */}
            <div className="flex items-center gap-6">
              <span aria-hidden className="flex gap-1.5">
                <i className="size-2.5 rounded-full bg-white/20" />
                <i className="size-2.5 rounded-full bg-white/20" />
                <i className="size-2.5 rounded-full bg-white/20" />
              </span>
              <div className="flex flex-wrap gap-x-5 gap-y-1 text-[14px] lg:text-[15px]">
                {demo.tabs.map((t) => (
                  <span key={t} className={`transition-colors duration-500 ${t === tool ? "text-white" : "text-white/35"}`}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* The question, typed */}
            <div className="mt-10 flex justify-end lg:mt-14">
              <p className="max-w-[90%] rounded-[16px] rounded-br-[6px] bg-white/[0.08] px-5 py-4 text-[17px] leading-[26px] lg:text-[20px] lg:leading-[30px]">
                {q.slice(0, typed)}
                <span aria-hidden className={`ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] bg-lime ${typed < q.length ? "opacity-100" : "nordic-caret"}`} />
              </p>
            </div>

            {/* The answer: three names, one of them yours */}
            <div className="mt-8 lg:mt-10">
              <p className={`text-[15px] text-white/60 transition-opacity duration-500 lg:text-[16px] ${answer > 0 ? "opacity-100" : "opacity-0"}`}>
                {demo.lead}
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {[0, 1, 2].map((r) => (
                  <li
                    key={r}
                    className="flex h-[54px] items-center gap-4 rounded-[12px] bg-white/[0.05] px-4 transition-opacity duration-500"
                    style={{ opacity: answer > r ? 1 : 0 }}
                  >
                    <span aria-hidden className="size-2 rounded-full bg-white/30" />
                    {r === demo.mark ? (
                      <span className="inline-flex h-[28px] items-center rounded-full bg-lime px-3.5 text-[14px] font-semibold text-black">{demo.rows[r]}</span>
                    ) : demo.rows[r] ? (
                      <span className="text-[15px] text-white/80 lg:text-[17px]">{demo.rows[r]}</span>
                    ) : (
                      <span className="h-[7px] rounded-full bg-white/15" style={{ width: r === 0 ? "46%" : "38%" }} />
                    )}
                    <span className="h-[7px] flex-1 rounded-full bg-white/[0.07]" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="relative h-[320px] sm:h-[420px] lg:h-auto">
            <HeroToy bot={bot} className="absolute inset-0" />
          </div>
        </div>
      </div>
      {asked && <BotChat bot={bot} first={asked.q} from={asked.from} onClose={closeChat} avatar={<ToyGlyph slug={bot.id} className="size-12" />} />}
    </section>
  );
}
