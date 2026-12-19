"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "@/components/icons";

/**
 * A row of cards that slides sideways (Home, Who We Work With). Phones swipe one card at a time; from md up two cards
 * show at once and from lg up three, with two round arrows under the row that move one screen of cards. The row runs
 * to the edges of the page so the next card peeks in at the side; the side padding keeps the first card in line with
 * the heading. Children are the <li> cards; aside sits on the left of the arrows (a link to see more).
 */
export default function CardRail({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState<[boolean, boolean]>([true, false]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setEdges((prev) => {
        const next: [boolean, boolean] = [el.scrollLeft <= 2, el.scrollLeft >= max - 2];
        return prev[0] === next[0] && prev[1] === next[1] ? prev : next;
      });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  // Moves by as many cards as fit on screen, so the next arrow click shows the next set
  const go = (dir: number) => {
    const el = ref.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const cs = getComputedStyle(el);
    const gap = parseFloat(cs.columnGap) || 0;
    const step = first.offsetWidth + gap;
    const inner = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const visible = Math.max(1, Math.floor((inner + gap + 1) / step));
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step * visible, behavior: smooth ? "smooth" : "auto" });
  };

  const ARROW =
    "flex size-12 items-center justify-center rounded-full border border-black/20 transition-[background-color,color,opacity] hover:bg-black hover:text-white disabled:pointer-events-none disabled:opacity-35";

  return (
    <>
      <ul
        ref={ref}
        data-reveal="fade"
        className="-mx-6 mt-10 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 pb-3 [scrollbar-width:none] md:-mx-10 md:mt-12 md:scroll-px-10 md:gap-6 md:px-10 lg:-mx-[200px] lg:mt-16 lg:scroll-px-[200px] lg:gap-8 lg:px-[200px] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>

      <div className="mt-8 flex items-center justify-center gap-6 md:justify-between lg:mt-12">
        {aside}
        <div className="hidden shrink-0 gap-3 md:flex">
          <button type="button" onClick={() => go(-1)} disabled={edges[0]} aria-label="Previous cards" className={ARROW}>
            <ArrowLeft className="size-5" aria-hidden />
          </button>
          <button type="button" onClick={() => go(1)} disabled={edges[1]} aria-label="Next cards" className={ARROW}>
            <ArrowRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </>
  );
}
