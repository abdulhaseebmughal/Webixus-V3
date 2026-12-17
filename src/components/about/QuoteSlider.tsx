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
  /** A confirmed fact about this client, shown under the name */
  note?: string;
};

/**
 * About: one client quote at a time, large, with the client's photo beside it (on phones a small photo by the name).
 * The arrows (or a swipe on phones) move between quotes; nothing moves by itself. Every slide stays in the page for
 * search engines and screen readers; only the current one is shown, so the section keeps the height of the longest
 * quote and never jumps.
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

  const face = (s: Slide, big: boolean) =>
    s.photo ? (
      <Image src={s.photo} alt="" fill sizes={big ? "(min-width: 1024px) 360px, 56px" : "56px"} className="object-cover" />
    ) : (
      <span aria-hidden className={`flex size-full items-center justify-center font-display text-black/70 ${big ? "text-[96px]" : "text-[20px]"}`}>
        {s.initials}
      </span>
    );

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
              className={`col-start-1 row-start-1 grid items-center gap-10 transition-[opacity,translate] duration-500 ease-out lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-20 ${
                on ? "visible opacity-100" : "invisible translate-y-3 opacity-0"
              }`}
            >
              <div>
                <blockquote>
                  {/* Two slanted lime strokes, the mark of the Webixus logo */}
                  <span aria-hidden className="mb-6 flex gap-1.5 lg:mb-8">
                    <span className="h-7 w-2 -skew-x-[20deg] rounded-[2px] bg-lime lg:h-9 lg:w-2.5" />
                    <span className="h-7 w-2 -skew-x-[20deg] rounded-[2px] bg-[#5d7f45] lg:h-9 lg:w-2.5" />
                  </span>
                  <p className="font-display text-[28px] leading-[1.22] tracking-[-0.02em] [text-wrap:pretty] lg:text-[44px] lg:leading-[1.18]">{s.big}</p>
                  {s.rest && <p className="mt-6 max-w-[60ch] text-[18px] leading-[30px] text-black/65 lg:mt-8 lg:text-[20px] lg:leading-[33px]">{s.rest}</p>}
                </blockquote>

                <figcaption className="mt-8 flex items-center gap-3.5 lg:mt-10">
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-full bg-cream lg:hidden">{face(s, false)}</span>
                  <span>
                    <span className="block text-[17px] font-semibold leading-6">{s.name}</span>
                    <span className="block text-[15px] leading-5 text-black/55">{s.role}</span>
                  </span>
                </figcaption>
                {s.note && (
                  <p className="mt-5 flex max-w-[60ch] gap-2.5 text-[15px] leading-[23px] text-black/70">
                    <span aria-hidden className="mt-[7px] size-2 shrink-0 rounded-full bg-lime ring-2 ring-lime/40" />
                    {s.note}
                  </p>
                )}
              </div>

              {/* The client's photo, large, on the right (desktop only) */}
              <div className="relative hidden aspect-square w-full overflow-hidden rounded-[28px] bg-cream lg:block">{face(s, true)}</div>
            </figure>
          );
        })}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-black/10 pt-8 lg:mt-16">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-1.5 text-[17px] font-semibold text-black underline decoration-black/25 underline-offset-4 transition-colors hover:decoration-black"
        >
          Read the case studies
          <ArrowRight className="size-4" aria-hidden />
        </Link>
        <div className="flex items-center gap-4">
          <span className="min-w-[44px] text-center text-[15px] tabular-nums text-black/55">
            {at + 1} / {n}
          </span>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous quote"
            className="flex size-12 items-center justify-center rounded-full border border-black/20 transition-colors hover:bg-black hover:text-white focus-visible:bg-black focus-visible:text-white"
          >
            <ArrowLeft className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next quote"
            className="flex size-12 items-center justify-center rounded-full border border-black/20 transition-colors hover:bg-black hover:text-white focus-visible:bg-black focus-visible:text-white"
          >
            <ArrowRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
