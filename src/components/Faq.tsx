"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Mark3D from "@/components/Mark3D";
import { FAQ } from "@/data/faq";

const QUESTIONS = FAQ;

// [file, left] — rows sit 240px apart on the 1920px canvas.
const LOGOS_ROW_1: [string, number][] = [
  ["a3e50", 86.89],
  ["ec112", 326.89],
  ["d90a3", 566.89],
  ["9e338", 806.89],
  ["3ca18", 1046.89],
  ["3b5e4", 1286.89],
  ["64acd", 1526.89],
  ["3cd97", 1766.89],
];
const LOGOS_ROW_2: [string, number][] = [
  ["6313e", -253.11],
  ["c1227", -13.11],
  ["e1dfd", 226.89],
  ["a511d", 466.89],
  ["c2049", 706.89],
  ["c53dc", 946.89],
  ["d0a98", 1186.89],
  ["4367a", 1426.89],
  ["a14b5", 1666.89],
];
// One full cycle of each row (logo count × 240px spacing).
const ROW_1_SHIFT = LOGOS_ROW_1.length * 240;
const ROW_2_SHIFT = LOGOS_ROW_2.length * 240;

function LogoRow({ logos, shift, top, direction }: { logos: [string, number][]; shift: number; top: number; direction: "left" | "right" }) {
  return (
    <div
      className={`absolute left-0 h-[75px] w-full ${direction === "left" ? "marquee-left" : "marquee-right"}`}
      style={{ top, ["--shift" as string]: `${shift}px` }}
    >
      {/* Two copies placed one cycle apart make the loop seamless. */}
      {[0, shift].map((offset) =>
        logos.map(([f, left]) => (
          <Image
            key={`${f}-${offset}`}
            src={`/assets/logos/wp-${f}.png`}
            alt=""
            width={200}
            height={75}
            className="absolute top-0 h-[75px] w-[200px] object-cover opacity-30"
            style={{ left: left + offset }}
          />
        )),
      )}
    </div>
  );
}

/**
 * The one FAQ of the site. items: the questions of this page (a service page passes its own); the site FAQ by default.
 * first: the FAQ is the first section under the page hero (Resources), so it slides over the hero with a rounded top
 * like the other first sections.
 * more: a link under the questions to all of them (Home shows only five).
 */
export default function Faq({
  items = QUESTIONS,
  first = false,
  more,
}: {
  items?: [question: string, answer: string][];
  first?: boolean;
  more?: { href: string; label: string };
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const zoneRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);

  // Desktop: the circle glides after the cursor across the logo band, then settles back.
  const CIRCLE = { left: 745, top: 958, size: 430 };
  const followCursor = (e: React.MouseEvent) => {
    const zone = zoneRef.current;
    const circle = circleRef.current;
    if (!zone || !circle) return;
    const r = zone.getBoundingClientRect();
    const scale = zone.offsetWidth / r.width; // undo the canvas zoom
    const x = (e.clientX - r.left) * scale;
    const y = (e.clientY - r.top) * scale;
    const dx = Math.min(1920 - CIRCLE.left - CIRCLE.size - 40, Math.max(40 - CIRCLE.left, x - CIRCLE.left - CIRCLE.size / 2));
    const dy = Math.min(90, Math.max(-90, y - CIRCLE.size / 2));
    circle.style.transform = `translate(${dx.toFixed(0)}px, ${dy.toFixed(0)}px) scale(1.05)`;
  };
  const resetCircle = () => {
    if (circleRef.current) circleRef.current.style.transform = "";
  };

  // Desktop: the questions start at 400px and each closed row takes 70px (60px row + 10px gap). The circle under them
  // starts at 958px. Below the last question there must stay room to open one answer (and the link to all questions),
  // about 190px, so the list never runs into the circle. Five questions fit; each one more pushes the circle, the logo
  // band and the section down by what is missing.
  const shift = Math.max(0, 400 + items.length * 70 - 10 + 190 - 958);

  return (
    <section
      data-tour="faq"
      id="faq"
      className={`relative w-full scroll-mt-[100px] overflow-hidden px-6 py-16 lg:h-[calc(1538px+var(--faq-shift))] lg:p-0 ${first ? "z-10 -mt-[66px] rounded-t-[50px] bg-cream" : ""}`}
      style={{ ["--faq-shift" as string]: `${shift}px` }}
    >
      <Link href="/contact" data-reveal className="flex h-16 w-[174px] items-center justify-center rounded-[40px] bg-lime text-[20px] leading-5 text-[#0a0a0a] lg:absolute lg:left-[201px] lg:top-[150px] btn-hover">
        Our Faqs
      </Link>

      <h2 data-reveal data-reveal-delay="100" className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] lg:text-[55.68px] capitalize leading-[1.18] tracking-[-0.036em] lg:absolute lg:left-[200px] lg:top-[244px] lg:mt-0 lg:w-[579px]">
        Everything You Need to Know Before You Start.
      </h2>

      {/* The Webixus mark as a 3D model: slow turn, leans to the cursor, drag to spin */}
      <div data-reveal className="mx-auto mt-10 h-[340px] w-full max-w-[340px] lg:absolute lg:left-[120px] lg:top-[430px] lg:mx-0 lg:mt-0 lg:h-[500px] lg:w-[430px]">
        <Mark3D className="h-full w-full" />
      </div>

      {/* Each question is its own soft white row on the cream: spacing separates them, no divider lines */}
      <div className="relative z-10 mt-10 lg:absolute lg:left-[567px] lg:top-[400px] lg:mt-0 lg:w-[1152px]">
        <ul className="flex flex-col gap-2.5">
          {items.map(([q, a], i) => {
            const isOpen = openIndex === i;
            const id = `faq-answer-${i}`;
            return (
              <li
                key={q}
                data-reveal
                data-reveal-delay={i * 60}
                className={`rounded-[18px] transition-colors duration-300 ${isOpen ? "bg-white" : "bg-white/70 hover:bg-white"}`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="relative flex min-h-[60px] w-full items-center py-3 pl-6 pr-[60px] text-left text-[clamp(16px,1.15vw,22px)] lg:text-[22px] text-[#222] transition-colors duration-200 hover:text-black"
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
                <div
                  id={id}
                  role="region"
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`pb-6 pl-6 pr-[60px] text-[16px] leading-[26px] text-[#555] transition-opacity duration-300 lg:text-[18px] lg:leading-[29px] ${
                        isOpen ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        {more && (
          <Link href={more.href} className="mt-6 inline-flex items-center gap-2 pl-6 text-[16px] font-semibold text-[#0a0a0a] transition-opacity duration-200 hover:opacity-60 lg:text-[17px]">
            {more.label}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </Link>
        )}
      </div>

      {/* Technology logos, scrolling slowly and faded on both sides */}
      <div className="pointer-events-none absolute left-0 top-[calc(1087px+var(--faq-shift))] hidden h-[214px] w-full lg:block">
        <LogoRow logos={LOGOS_ROW_1} shift={ROW_1_SHIFT} top={0} direction="left" />
        <LogoRow logos={LOGOS_ROW_2} shift={ROW_2_SHIFT} top={115} direction="right" />
        <div className="absolute left-0 top-0 h-full w-[510px] bg-gradient-to-r from-cream to-transparent" />
        <div className="absolute right-0 top-0 h-full w-[510px] bg-gradient-to-l from-cream to-transparent" />
      </div>

      {/* Hover zone over the logo band that the circle follows */}
      <div
        ref={zoneRef}
        aria-hidden
        onMouseMove={followCursor}
        onMouseLeave={resetCircle}
        className="absolute left-0 top-[calc(958px+var(--faq-shift))] hidden h-[430px] w-full lg:block"
      />

      <div
        ref={circleRef}
        className="relative mx-auto mt-16 flex size-[300px] items-center justify-center rounded-full bg-white/10 backdrop-blur-[5px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:pointer-events-none lg:absolute lg:left-[745px] lg:top-[calc(958px+var(--faq-shift))] lg:mt-0 lg:size-[430px]"
      >
        <span aria-hidden className="spin-slow pointer-events-none absolute inset-0 rounded-full border-[1.34px] border-[#c9d1d1]" />
        <p className="relative w-[86%] text-center font-display text-[clamp(28px,2.3vw,44px)] lg:text-[44px] capitalize leading-[1.18] text-black">
          Whatever <span>your website runs on.</span> We speak it.
        </p>
      </div>
    </section>
  );
}
