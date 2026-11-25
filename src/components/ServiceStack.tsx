"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export type StackService = {
  title: string;
  text: string;
  chips: { label: string; lime: boolean }[];
};

/**
 * Cards that stack while scrolling: each card sticks near the top, the next one slides
 * up over it, and the cards underneath shrink and darken a little so the pile has depth.
 */
export default function ServiceStack({ items }: { items: StackService[] }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const slots = [...root.querySelectorAll<HTMLElement>("[data-stack-slot]")];
    const cards = slots.map((s) => s.querySelector<HTMLElement>("[data-stack-card]"));
    const shades = slots.map((s) => s.querySelector<HTMLElement>("[data-stack-shade]"));
    if (reduced) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      // How far each card has travelled to its sticky spot (0 = still below, 1 = stuck).
      const progress = slots.map((slot) => {
        const r = slot.getBoundingClientRect();
        if (!slot.offsetHeight) return 0;
        const zoom = r.height / slot.offsetHeight; // the desktop canvas is CSS-zoomed
        const stickTop = parseFloat(getComputedStyle(slot).top) * zoom;
        const travel = r.height * 0.9;
        return Math.min(1, Math.max(0, 1 - (r.top - stickTop) / travel));
      });
      slots.forEach((_, i) => {
        let covered = 0;
        for (let j = i + 1; j < slots.length; j++) covered += progress[j];
        const card = cards[i];
        const shade = shades[i];
        if (card) card.style.transform = `scale(${(1 - Math.min(covered, 4) * 0.045).toFixed(4)})`;
        if (shade) shade.style.opacity = Math.min(0.45, covered * 0.14).toFixed(3);
      });
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, []);

  return (
    <div ref={rootRef} className="service-stack mx-auto w-full max-w-[1240px]">
      {items.map((s, i) => (
        <div
          key={s.title}
          data-stack-slot
          className="service-stack-slot"
          style={{ ["--i" as string]: i, zIndex: i + 1 }}
        >
          <article
            data-stack-card
            className="group relative overflow-hidden rounded-[24px] bg-[#fbfef3] p-7 shadow-[0_-24px_60px_-34px_rgba(0,0,0,0.7)] md:p-10 lg:grid lg:min-h-[280px] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end lg:gap-16 lg:rounded-[28px] lg:p-[52px]"
          >
            <div className="absolute right-7 top-7 size-[38px] transition-transform duration-500 ease-out group-hover:rotate-90 md:right-10 md:top-10 lg:right-[52px] lg:top-[52px] lg:size-[43px]">
              <Image src="/assets/core/growth-icon.svg" alt="" fill unoptimized className="max-w-none" />
            </div>

            <div className="pr-14 lg:pr-0">
              <span className="font-display text-[18px] text-[#6f7781] lg:text-[22px]">
                {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-display text-[30px] leading-[1.1] tracking-[-0.015em] text-black md:text-[38px] lg:mt-3 lg:text-[50px]">
                {s.title}
              </h3>
              <p className="mt-3 max-w-[560px] text-[15px] leading-[24px] text-[#2b2e2a] lg:mt-4 lg:text-[18px] lg:leading-[29px]">{s.text}</p>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2 lg:mt-0 lg:justify-end lg:gap-[10px]">
              {s.chips.map((c) => (
                <li
                  key={c.label}
                  className={`flex h-[32px] items-center whitespace-nowrap rounded-[40px] px-[14px] text-[15px] leading-5 text-[#0a0a0a] lg:h-[38px] lg:px-[18px] lg:text-[18px] ${
                    c.lime ? "bg-[rgba(188,234,62,0.25)]" : "bg-[#efefea]"
                  }`}
                >
                  {c.label}
                </li>
              ))}
            </ul>

            <span data-stack-shade aria-hidden className="pointer-events-none absolute inset-0 bg-black opacity-0" />
          </article>
        </div>
      ))}
    </div>
  );
}
