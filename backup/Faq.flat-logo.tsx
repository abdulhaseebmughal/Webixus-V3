"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const QUESTIONS: [question: string, answer: string][] = [
  [
    "Can a new website help generate more business?",
    "Yes. A website built around clear messaging, fast performance, search visibility and simple calls to action makes it easier for visitors to trust you and get in touch, which turns more traffic into real inquiries.",
  ],
  [
    "How much does a website or digital project cost?",
    "It depends on the scope and goals of the project. Our packages start at $1,500 and every quote is based on what your business actually needs. See the Services page or contact us for a tailored estimate.",
  ],
  [
    "How long does it take to launch a project?",
    "Timelines depend on size and complexity. A focused landing page can launch in a few weeks, while larger websites and software take longer. You get a clear timeline before work starts, and we keep to it.",
  ],
  [
    "What happens if I need changes after launch?",
    "Every package includes revision rounds, and we stay available after launch for updates, fixes and improvements so your website keeps working as your business grows.",
  ],
  [
    "Can you improve my existing website?",
    "Yes. We can review your current website, identify what is holding it back in design, speed, SEO or conversion, and then improve or rebuild it without losing what already works.",
  ],
  [
    "Can Webixus handle the entire digital journey?",
    "Yes. Branding, design, development, marketing, client acquisition and automation are handled under one roof, so every part of your digital presence works together.",
  ],
  [
    "How do we get started?",
    "Send us a message through the Contact page with a few details about your business and goals. We will reply within one business day to plan the next steps together.",
  ],
];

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

const SHAPES = [
  { f: "bc991", l: 276.1, t: 465.65, w: 151.82, h: 377.79 },
  { f: "19cf0", l: 210.62, t: 465.65, w: 107.28, h: 194.83 },
  { f: "25b7f", l: 241.15, t: 465.65, w: 131.77, h: 286.06 },
];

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

export default function Faq() {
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

  return (
    <section id="faq" className="relative w-full scroll-mt-[100px] overflow-hidden px-6 py-16 lg:h-[1538px] lg:p-0">
      {/* Brand shape: faint at first, fills with the brand green while scrolling (all pieces together) */}
      <div
        data-scroll-progress
        className="pointer-events-none absolute left-0 top-[465.65px] hidden h-[378px] w-[440px] lg:block"
      >
        {SHAPES.map((s) => (
          <Image
            key={s.f}
            src={`/assets/faq/shape-${s.f}.svg`}
            alt=""
            width={s.w}
            height={s.h}
            unoptimized
            className="scroll-brand float-slow absolute max-w-none"
            style={{ left: s.l, top: s.t - 465.65, width: s.w, height: s.h }}
          />
        ))}
      </div>

      <Link href="/contact" data-reveal className="flex h-16 w-[174px] items-center justify-center rounded-[40px] bg-lime text-[20px] leading-5 text-[#0a0a0a] lg:absolute lg:left-[201px] lg:top-[150px] btn-hover">
        Our Faqs
      </Link>

      <h2 data-reveal data-reveal-delay="100" className="mt-8 font-display text-[clamp(34px,2.9vw,56px)] lg:text-[55.68px] capitalize leading-[1.18] tracking-[-0.036em] lg:absolute lg:left-[200px] lg:top-[244px] lg:mt-0 lg:w-[579px]">
        Everything You Need to Know Before We Build.
      </h2>

      <ul className="relative z-10 mt-10 lg:absolute lg:left-[567px] lg:top-[415px] lg:mt-0 lg:w-[1152px]">
        {QUESTIONS.map(([q, a], i) => {
          const isOpen = openIndex === i;
          const id = `faq-answer-${i}`;
          return (
            <li key={q} data-reveal data-reveal-delay={i * 60} className="border-t border-[#e2e2e2]">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="relative flex min-h-[63.3px] w-full items-center py-3 pl-[19.5px] pr-[60px] text-left text-[clamp(16px,1.15vw,22px)] lg:text-[22px] text-[#222] transition-colors duration-200 hover:text-black"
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
                    className={`pb-5 pl-[19.5px] pr-[60px] text-[16px] leading-[26px] text-[#555] transition-opacity duration-300 ${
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

      {/* Technology logos, scrolling slowly and faded on both sides */}
      <div className="pointer-events-none absolute left-0 top-[1087px] hidden h-[214px] w-full lg:block">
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
        className="absolute left-0 top-[958px] hidden h-[430px] w-full lg:block"
      />

      <div
        ref={circleRef}
        className="relative mx-auto mt-16 flex size-[300px] items-center justify-center rounded-full bg-white/10 backdrop-blur-[5px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:pointer-events-none lg:absolute lg:left-[745px] lg:top-[958px] lg:mt-0 lg:size-[430px]"
      >
        <span aria-hidden className="spin-slow pointer-events-none absolute inset-0 rounded-full border-[1.34px] border-[#c9d1d1]" />
        <p className="relative w-[86%] text-center font-display text-[clamp(28px,2.3vw,44px)] lg:text-[44px] capitalize leading-[1.18] text-black">
          Whatever <span>your website runs on.</span> We speak it.
        </p>
      </div>
    </section>
  );
}
