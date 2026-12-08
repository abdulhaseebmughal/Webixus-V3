"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type EditorialSlide = { title: string; lines: readonly string[]; tab?: string };

const AUTO_MS = 3000;
const EASE = "transform 0.9s cubic-bezier(0.45,0,0.2,1)";

/**
 * The editorial slider of the About page: one centred slide at a time with a title and a few lines, named tabs and
 * dots below. Slides advance on their own every 3 seconds and can be dragged with a mouse or swiped with a finger.
 * During a drag the track is moved directly (no React renders), so it follows the pointer at full frame rate.
 */
export default function EditorialSlider({
  slides,
  label,
  titleClass = "font-display text-[40px] leading-[1.1] tracking-[-0.02em] text-[#0a0a0a] lg:text-[56px]",
  lineClass = "text-[19px] leading-[30px] text-[#2b2f2c] lg:text-[24px] lg:leading-[38px]",
  sweepTabs = false,
  flowText = false,
}: {
  slides: readonly EditorialSlide[];
  /** Name of the carousel for screen readers */
  label: string;
  titleClass?: string;
  lineClass?: string;
  /** Tab names take the soft green to black ink sweep on hover (globals.css .ink-sweep) */
  sweepTabs?: boolean;
  /** A slow green wave keeps flowing over each slide's title and lines (globals.css .ink-flow) */
  flowText?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, id: -1, x0: 0, y0: 0, dx: 0, locked: false });
  const count = slides.length;

  const place = useCallback((i: number, dx = 0, animate = true) => {
    const t = track.current;
    if (!t) return;
    t.style.transition = animate ? EASE : "none";
    t.style.transform = `translate3d(calc(${-i * 100}% + ${dx}px), 0, 0)`;
  }, []);

  useEffect(() => place(index), [index, place]);

  // Auto advance every 3 seconds, paused only while dragging, when the tab is hidden or when motion is reduced
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count);
    }, AUTO_MS);
    return () => clearInterval(id);
  }, [paused, index, count]);

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { active: true, id: e.pointerId, x0: e.clientX, y0: e.clientY, dx: 0, locked: false };
    setPaused(true);
  };

  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.active || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x0;
    if (!d.locked) {
      // Wait to see whether this is a sideways drag before taking over the pointer
      if (Math.abs(dx) < 6) return;
      if (Math.abs(e.clientY - d.y0) > Math.abs(dx)) {
        d.active = false;
        return;
      }
      d.locked = true;
      viewport.current?.setPointerCapture(e.pointerId);
    }
    const atEdge = (index === 0 && dx > 0) || (index === count - 1 && dx < 0);
    d.dx = atEdge ? dx * 0.3 : dx;
    place(index, d.dx, false);
  };

  const onUp = (e: React.PointerEvent) => {
    const d = drag.current;
    if (e.pointerId !== d.id) return;
    setPaused(false);
    const wasDrag = d.locked;
    d.active = false;
    d.locked = false;
    if (!wasDrag) return;
    const w = viewport.current?.offsetWidth ?? 1;
    let next = index;
    if (d.dx < -w * 0.15) next = Math.min(index + 1, count - 1);
    else if (d.dx > w * 0.15) next = Math.max(index - 1, 0);
    if (next === index) place(index);
    else setIndex(next);
    d.dx = 0;
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={viewport}
        className="cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <div ref={track} className="flex will-change-transform">
          {slides.map(({ title, lines }, i) => (
            <article
              key={title}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== index}
              className={`w-full shrink-0 px-2 text-center transition-opacity duration-[900ms] ease-in-out ${i === index ? "opacity-100" : "opacity-0"}`}
            >
              <div className="mx-auto max-w-[860px]">
                <h3 className={`${titleClass} ${flowText ? "ink-flow" : ""}`}>{title}</h3>
                <div className={`mt-6 space-y-3 ${lineClass}`}>
                  {lines.map((l, n) => (
                    // Each line starts a little later, so the wave runs down the slide from the title
                    <p key={l} className={flowText ? "ink-flow" : undefined} style={flowText ? { animationDelay: `${(n + 1) * 0.35}s` } : undefined}>
                      {l}
                    </p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center gap-5">
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-2" role="tablist" aria-label="Choose a slide">
          {slides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              role="tab"
              aria-selected={i === index}
              onClick={() => setIndex(i)}
              className={
                sweepTabs
                  ? `ink-sweep text-[16px] ${i === index ? "font-semibold" : ""}`
                  : `text-[16px] transition-colors duration-300 ${i === index ? "font-semibold text-[#0a0a0a]" : "text-[#0a0a0a]/45 hover:text-[#0a0a0a]/75"}`
              }
            >
              {s.tab ?? s.title}
            </button>
          ))}
        </div>
        <div className="flex gap-2" aria-hidden>
          {slides.map((s, i) => (
            <span key={s.title} className={`size-2 rounded-full transition-colors duration-300 ${i === index ? "bg-[#0a0a0a]" : "bg-[#0a0a0a]/20"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
