"use client";

import { useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export type Slide = {
  id: string;
  /** The first sentence(s), shown large */
  big: string;
  /** The sentence(s) that follow, in their original order, shown smaller */
  rest: string;
  name: string;
  role: string;
  photo?: string;
  initials: string;
  /** A confirmed fact about this client, shown as a lime note */
  note?: string;
};

/**
 * About: one client quote at a time, large. The arrows (or a swipe on phones) move between quotes; nothing moves by
 * itself. Every slide stays in the page for search engines and screen readers; only the current one is shown, so the
 * section keeps the height of the longest quote and never jumps.
 */
export default function QuoteSlider({ slides }: { slides: Slide[] }) {
  const [at, setAt] = useState(0);
  const startX = useRef<number | null>(null);
  const n = slides.length;
  const go = (d: number) => setAt((i) => (i + d + n) % n);

  const down = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") startX.current = e.clientX;
  };
  const up = (e: PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1);
  };

  return (
    <div aria-roledescription="carousel" aria-label="What clients say">
      <div className="grid touch-pan-y" aria-live="polite" onPointerDown={down} onPointerUp={up} onPointerCancel={() => (startX.current = null)}>
        {slides.map((s, i) => {
          const on = i === at;
          return (
            <figure
              key={s.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${n}`}
              aria-hidden={!on}
              inert={!on}
              className={`col-start-1 row-start-1 grid gap-10 transition-[opacity,translate] duration-500 ease-out lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16 ${
                on ? "visible opacity-100" : "invisible translate-y-3 opacity-0"
              }`}
            >
              <blockquote>
                {/* Two slanted lime strokes, the mark of the Webixus logo */}
                <span aria-hidden className="mb-6 flex gap-1.5 lg:mb-8">
                  <span className="h-7 w-2 -skew-x-[20deg] rounded-[2px] bg-lime lg:h-9 lg:w-2.5" />
                  <span className="h-7 w-2 -skew-x-[20deg] rounded-[2px] bg-lime/60 lg:h-9 lg:w-2.5" />
                </span>
                <p className="font-display text-[28px] leading-[1.22] tracking-[-0.02em] text-white [text-wrap:pretty] lg:text-[44px] lg:leading-[1.18]">{s.big}</p>
                {s.rest && <p className="mt-6 max-w-[60ch] text-[18px] leading-[30px] text-white/65 lg:mt-8 lg:text-[20px] lg:leading-[33px]">{s.rest}</p>}
              </blockquote>

              <figcaption className="flex flex-col gap-4 self-end lg:pb-2">
                <span className="flex items-center gap-3.5">
                  {s.photo ? (
                    <span className="relative size-14 shrink-0 overflow-hidden rounded-full">
                      <Image src={s.photo} alt="" fill sizes="56px" className="object-cover" />
                    </span>
                  ) : (
                    <span aria-hidden className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white/10 text-[17px] font-semibold text-white">
                      {s.initials}
                    </span>
                  )}
                  <span>
                    <span className="block text-[17px] font-semibold leading-6 text-white">{s.name}</span>
                    <span className="block text-[15px] leading-5 text-white/60">{s.role}</span>
                  </span>
                </span>
                {s.note && <span className="rounded-[14px] border border-lime/30 px-4 py-3 text-[15px] leading-[23px] text-lime">{s.note}</span>}
              </figcaption>
            </figure>
          );
        })}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-8 lg:mt-16">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-1.5 text-[17px] font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
        >
          Read the case studies
          <ArrowRight className="size-4" aria-hidden />
        </Link>
        <div className="flex items-center gap-4">
          <span className="min-w-[44px] text-center text-[15px] tabular-nums text-white/60">
            {at + 1} / {n}
          </span>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous quote"
            className="flex size-12 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black"
          >
            <ArrowLeft className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next quote"
            className="flex size-12 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black"
          >
            <ArrowRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
