"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * A short FAQ for one page. Same type, chevron and opening motion as the site FAQ (src/components/Faq.tsx);
 * each question sits on its own white rounded row instead of a ruled line.
 */
export default function PageFaq({ items, idPrefix }: { items: [string, string][]; idPrefix: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ul className="flex flex-col gap-3">
      {items.map(([q, a], i) => {
        const isOpen = open === i;
        const id = `${idPrefix}-answer-${i}`;
        return (
          <li key={q} data-reveal data-reveal-delay={i * 60} className="rounded-[18px] bg-white lg:rounded-[24px]">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={id}
              onClick={() => setOpen(isOpen ? null : i)}
              className="relative flex min-h-[63.3px] w-full items-center py-3 pl-[19.5px] pr-[60px] text-left text-[clamp(16px,1.15vw,22px)] text-[#222] transition-colors duration-200 hover:text-black lg:pl-7 lg:text-[22px]"
            >
              {q}
              <Image
                src="/assets/faq/chevron.svg"
                alt=""
                width={13.15}
                height={7.31}
                unoptimized
                className={`absolute right-[25.4px] top-1/2 -mt-[3.65px] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
              />
            </button>
            <div id={id} role="region" className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <p className={`pb-5 pl-[19.5px] pr-[60px] text-[16px] leading-[26px] text-[#555] transition-opacity duration-300 lg:pl-7 ${isOpen ? "opacity-100" : "opacity-0"}`}>{a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
