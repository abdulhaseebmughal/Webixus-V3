"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Compass, MessageCircle, type LucideIcon } from "lucide-react";
import { ToyGlyph } from "@/components/ServiceToy";
import { serviceAccent } from "@/data/service-toys";
import ChapterPill from "@/components/about/ChapterPill";

/**
 * About chapter 07: "Where are you right now?" The visitor picks the line that sounds like them and sees the one
 * next step that fits, with its button. Services show their toy on their page tint. Confirmed facts only.
 */

type Action = { label: string; href: string; growth?: boolean };
type Step = {
  line: string;
  title: string;
  text: string;
  primary: Action;
  secondary?: Action;
  /** A service slug: its toy and tint. Otherwise an icon on lime or cream */
  toy?: string;
  Icon?: LucideIcon;
  tint?: string;
};

const STEPS: Step[] = [
  {
    line: "I do not know where to start",
    title: "Start with the Free Growth Check",
    text: "A short conversation with our AI about where you want to go and what is in the way. In about 3 minutes you get a personal growth plan. It is free and there is no sales pitch.",
    primary: { label: "Start the Free Growth Check", href: "/contact", growth: true },
    Icon: Compass,
    tint: "#eef8d6",
  },
  {
    line: "I want a clear plan with a real person",
    title: "The Growth Blueprint",
    text: "A walkthrough with our founder. Vision then Friction then Solution. You see your full plan with visual designs before you commit.",
    primary: { label: "See The Growth Blueprint", href: "/services/growth-blueprint" },
    toy: "growth-blueprint",
  },
  {
    line: "I want AI and Google to recommend me",
    title: "Found Everywhere",
    text: "We check where you show up today. We build the content and pages AI and Google understand. Then we check again every month so you see the progress.",
    primary: { label: "See Found Everywhere", href: "/services/ai-visibility" },
    toy: "ai-visibility",
  },
  {
    line: "I want my website to answer and book for me",
    title: "Booked in Your Voice",
    text: "An AI trained on your own work answers your visitors in your voice with answers you approve. Then it guides them to book a call with you.",
    primary: { label: "See Booked in Your Voice", href: "/services/booked-in-your-voice" },
    secondary: { label: "Or give every visitor a tour", href: "/services/ai-website-tour" },
    toy: "booked-in-your-voice",
  },
  {
    line: "I want to see proof first",
    title: "Read the real stories",
    text: "Every case study shows what the client wanted and what stood in the way and what we built. Client Voices has every review and video word for word.",
    primary: { label: "Read the Case Studies", href: "/case-studies" },
    secondary: { label: "Hear the client voices", href: "/client-voices" },
    Icon: BadgeCheck,
    tint: "#f5f0ed",
  },
  {
    line: "I just want to talk to a person",
    title: "Write to us",
    text: "Tell us a little about your work and your goal. We reply within one business day. Your first call is with our founder Abdul Haseeb and there is no sales team.",
    primary: { label: "Write to Us", href: "/contact" },
    secondary: { label: "haseeb@webixus.com", href: "mailto:haseeb@webixus.com" },
    Icon: MessageCircle,
    tint: "#f0f1fe",
  },
];

const GRID = {
  backgroundImage: "linear-gradient(90deg, rgba(255,255,255,0.85) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.85) 1px, transparent 1px)",
  backgroundSize: "28px 28px",
};

function ActionLink({ a, primary }: { a: Action; primary?: boolean }) {
  const cls = primary
    ? "btn-hover inline-flex h-[52px] items-center gap-2 rounded-[80px] bg-black px-7 text-[16px] font-semibold text-white"
    : "inline-flex h-[52px] items-center text-[16px] font-semibold text-black/70 underline decoration-black/25 underline-offset-4 transition-colors hover:text-black";
  return (
    <Link href={a.href} data-growth-check={a.growth || undefined} className={cls}>
      {a.label}
      {primary && <ArrowRight className="size-4" aria-hidden />}
    </Link>
  );
}

export default function AboutNextStep() {
  const [pick, setPick] = useState(0);
  const answerRef = useRef<HTMLDivElement>(null);
  const s = STEPS[pick];
  const accent = s.toy ? serviceAccent(s.toy) : null;
  const Icon = s.Icon;

  // On a phone the answer sits under the six lines, so bring it into view after a pick
  const choose = (i: number) => {
    setPick(i);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() => answerRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }));
    }
  };

  return (
    <section data-tour="next" id="next-step" className="relative w-full scroll-mt-24 px-6 pb-4 pt-20 lg:px-[200px] lg:pb-0 lg:pt-[150px]">
      <div className="grid gap-10 sm:rounded-[40px] sm:border sm:border-black/10 sm:bg-white sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14 lg:p-14">
        <div>
          <ChapterPill id="next-step" />
          <h2 data-reveal data-reveal-delay="100" className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] leading-[1.1] tracking-[-0.03em] lg:text-[56px]">
            Where Are You Right Now?
          </h2>
          <p data-reveal data-reveal-delay="200" className="mt-5 max-w-[520px] text-[18px] leading-[28px] text-black/70">
            Pick the line that sounds most like you. We show you the one next step that fits.
          </p>

          <ul role="radiogroup" aria-label="Where are you right now" className="mt-8 flex flex-col gap-2.5">
            {STEPS.map((o, i) => {
              const on = i === pick;
              return (
                <li key={o.line}>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => choose(i)}
                    className={`flex w-full items-center gap-4 rounded-[18px] border px-5 py-4 text-left text-[17px] leading-[24px] transition-colors duration-200 lg:text-[18px] ${
                      on ? "border-transparent bg-lime text-black" : "border-black/10 bg-white text-black/80 hover:bg-cream sm:bg-cream/60"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`flex size-6 shrink-0 items-center justify-center rounded-full border-2 ${on ? "border-black bg-black" : "border-black/30"}`}
                    >
                      {on && <span className="size-2 rounded-full bg-lime" />}
                    </span>
                    <span className="flex-1">{o.line}</span>
                    <ArrowRight className={`size-4 shrink-0 transition-opacity ${on ? "opacity-100" : "opacity-0"}`} aria-hidden />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* The next step for the line picked. key restarts the soft entrance each time */}
        <div ref={answerRef} aria-live="polite" className="flex scroll-mt-24">
          <div key={pick} className="about-step-in flex w-full flex-col overflow-hidden rounded-[28px] border border-black/10 bg-white">
            <div className="relative flex h-[220px] items-center justify-center lg:h-[300px]" style={{ backgroundColor: accent?.wash ?? s.tint, ...GRID }}>
              <span aria-hidden className="absolute bottom-7 left-7 size-3 rounded-full" style={{ backgroundColor: accent?.deep ?? "#0a0a0a" }} />
              <span aria-hidden className="absolute right-9 top-9 size-2 rounded-full bg-black/50" />
              {s.toy ? (
                <ToyGlyph slug={s.toy} className="size-[120px] lg:size-[150px]" />
              ) : (
                Icon && (
                  <span className="flex size-[120px] items-center justify-center rounded-full bg-white shadow-[0_18px_40px_-20px_rgba(0,0,0,0.35)] lg:size-[150px]">
                    <Icon className="size-12 lg:size-14" strokeWidth={1.5} aria-hidden />
                  </span>
                )
              )}
            </div>
            <div className="flex flex-1 flex-col p-7 lg:p-10">
              <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-black/45">Your next step</p>
              <h3 className="mt-3 font-serif text-[32px] font-medium leading-[40px] tracking-[-0.012em] lg:text-[38px] lg:leading-[46px]">{s.title}</h3>
              <p className="mt-4 text-[17px] leading-[28px] text-black/70">{s.text}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-8">
                <ActionLink a={s.primary} primary />
                {s.secondary && <ActionLink a={s.secondary} />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
