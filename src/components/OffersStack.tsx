"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";

type Offer = {
  id: string;
  title: string;
  tag: string;
  text: string;
  items: string[];
  /** Detail page for this offer; the front card and its button open it.  */
  page?: string;
  theme: {
    card: string; // background / text colour of the card
    muted: string; // secondary text
    chip: string; // deliverable chip
    cta: string; // call-to-action button
    bg?: string; // optional artwork from the existing site assets
  };
};

const OFFERS: Offer[] = [
  {
    id: "ai-solutions",
    title: "AI Solutions",
    tag: "Automate & Scale",
    text: "Intelligent systems that take repetitive work off your team and keep leads, clients and data moving on their own.",
    items: ["Train On Your Voice", "AI-Driven SaaS Product (EMS)"],
    page: "/offers/ai-solutions",
    theme: {
      card: "bg-black text-white",
      muted: "text-white/70",
      chip: "bg-white/10 text-white",
      cta: "bg-lime text-black",
      bg: "/assets/stories/card1-bg.png",
    },
  },
  {
    id: "web-solutions",
    page: "/offers/web-solutions",
    title: "Web Solutions",
    tag: "Build & Convert",
    text: "Fast, conversion-focused websites and web platforms built to earn trust and turn visitors into enquiries.",
    items: ["Business Website", "Brand Portfolio"],
    theme: {
      card: "bg-lime text-black",
      muted: "text-black/70",
      chip: "bg-black/10 text-black",
      cta: "bg-black text-white",
    },
  },
  {
    id: "brand-solutions",
    page: "/offers/brand-solutions",
    title: "Brand Solutions",
    tag: "Stand Out",
    text: "A clear, distinctive identity that makes your business recognisable and consistent everywhere it shows up.",
    items: ["Brand Strategy", "Logo & Visual Identity", "Brand Guidelines", "Brand Collateral Design"],
    theme: {
      card: "bg-[#f0f1fe] text-[#111616]",
      muted: "text-[#111616]/70",
      chip: "bg-white text-[#111616]",
      cta: "bg-black text-white",
    },
  },
  {
    id: "content-solutions",
    page: "/offers/content-solutions",
    title: "Content Solutions",
    tag: "Engage & Explain",
    text: "Video, visuals and copy that explain what you do, hold attention and keep your audience coming back.",
    items: ["Long Form", "Short Form", "UGC"],
    theme: {
      card: "bg-white text-black",
      muted: "text-[#6f7781]",
      chip: "bg-cream text-black",
      cta: "bg-lime text-black",
    },
  },
  {
    id: "marketing-solutions",
    page: "/offers/marketing-solutions",
    title: "Marketing Solutions",
    tag: "Grow & Acquire",
    text: "Growth campaigns and acquisition systems that bring in qualified leads and measurable, reportable results.",
    items: ["Paid Ads Management", "SEO & AEO", "Lead Funnels & B2B Outreach", "Analytics & Reporting"],
    theme: {
      card: "bg-black text-white",
      muted: "text-white/70",
      chip: "bg-white/10 text-white",
      cta: "bg-white text-black",
      bg: "/assets/why/bg.png",
    },
  },
];

/**
 * Where a card sits for each depth (0 = front). x / y are multiples of the
 * responsive --spread-x / --spread-y, r of --rot, s is the scale. Odd depths
 * fan out to the left, even ones to the right, like a hand of cards.
 */
const SLOTS = [
  { x: 0, y: 0, r: 0, s: 1 },
  { x: -1, y: 0.5, r: -1, s: 0.93 },
  { x: 1, y: 0.5, r: 1, s: 0.93 },
  { x: -1.85, y: 1, r: -1.9, s: 0.86 },
  { x: 1.85, y: 1, r: 1.9, s: 0.86 },
];

/** Extra spin each card has while it drops in from the top of the screen. */
const DROP_SPIN = [-16, 12, -9, 18, -13];

const pad = (n: number) => String(n).padStart(2, "0");

export default function OffersStack() {
  // order[0] is the card at the front, order[1] directly behind it, and so on.
  const [order, setOrder] = useState(() => OFFERS.map((_, i) => i));
  const [entered, setEntered] = useState(false);
  const [settled, setSettled] = useState(false);
  const [rising, setRising] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  // Drag / swipe: where the pointer went down, and whether it turned into a sideways drag.
  const drag = useRef<{ id: number; x: number; y: number; active: boolean } | null>(null);
  const dragged = useRef(false);

  // Cards drop in once the stack scrolls into view (straight away with reduced motion).
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEntered(true);
      setSettled(true);
      return;
    }
    let timer = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          setEntered(true);
          // After the staggered drop, clear the delays so clicks respond instantly.
          timer = window.setTimeout(() => setSettled(true), 1900);
        }
      },
      { threshold: 0.2 },
    );
    io.observe(stage);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  /** Bring a card to the front; the previous front card moves directly behind it. */
  const select = useCallback((index: number) => {
    setOrder((prev) => {
      if (prev[0] === index) return prev;
      const rest = prev.filter((i) => i !== index && i !== prev[0]);
      return [index, prev[0], ...rest];
    });
    setRising(index);
  }, []);

  const front = order[0];
  const step = (dir: 1 | -1) => select((front + dir + OFFERS.length) % OFFERS.length);

  // Drag with the mouse or swipe with a finger: left brings the next card forward, right the previous one.
  // Vertical movement is left to the page so it still scrolls on phones.
  const resetDrag = () => {
    const stage = stageRef.current;
    if (!stage) return;
    delete stage.dataset.dragging;
    stage.style.setProperty("--drag-x", "0px");
  };
  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, active: false };
    dragged.current = false;
  };
  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current;
    const stage = stageRef.current;
    if (!d || d.id !== e.pointerId || !stage) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.active) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
      d.active = true;
      dragged.current = true;
      stage.setPointerCapture(e.pointerId);
      stage.dataset.dragging = "true";
    }
    stage.style.setProperty("--drag-x", `${dx}px`);
  };
  const onPointerUp = (e: PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== e.pointerId || !d.active) return;
    resetDrag();
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
    // The click that follows this pointerup is swallowed; clear the flag right after it.
    window.setTimeout(() => {
      dragged.current = false;
    }, 0);
  };
  const onPointerCancel = () => {
    drag.current = null;
    resetDrag();
  };

  return (
    <div>
      <div
        ref={stageRef}
        className="offer-stage"
        data-entered={entered ? "true" : "false"}
        data-settled={settled ? "true" : "false"}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onDragStart={(e) => e.preventDefault()}
      >
        {OFFERS.map((offer, i) => {
          const depth = order.indexOf(i);
          const slot = SLOTS[depth];
          const isFront = depth === 0;
          const activate = (e: MouseEvent) => {
            // The click that ends a drag does nothing (no card change, no link).
            if (dragged.current) {
              e.preventDefault();
              e.stopPropagation();
              dragged.current = false;
              return;
            }
            // The front card itself stays put; only its "Discuss This Offer" button opens the offer page.
            if (isFront) return;
            // A click anywhere on a card behind the front one brings it forward (and never follows its link).
            e.preventDefault();
            e.stopPropagation();
            select(i);
          };
          const onKey = (e: KeyboardEvent) => {
            if (isFront || (e.key !== "Enter" && e.key !== " ")) return;
            e.preventDefault();
            select(i);
          };
          return (
            <div
              key={offer.id}
              className="offer-slot"
              style={{
                zIndex: 10 - depth,
                transform: `translate3d(calc(${slot.x} * var(--spread-x)), calc(${slot.y} * var(--spread-y)), 0) rotate(calc(${slot.r} * var(--rot))) scale(${slot.s})`,
                // Entrance: the back cards drop first and the front card lands last.
                ["--drop-delay" as string]: `${(OFFERS.length - 1 - depth) * 150}ms`,
                ["--drop-spin" as string]: `${DROP_SPIN[i]}deg`,
              }}
            >
              <div className="offer-drop">
                <article
                  role={isFront ? "group" : "button"}
                  tabIndex={isFront ? -1 : 0}
                  aria-label={isFront ? offer.title : `Show ${offer.title}`}
                  aria-current={isFront ? "true" : undefined}
                  onClickCapture={activate}
                  onKeyDown={onKey}
                  data-front={isFront ? "true" : "false"}
                  className={`offer-card relative flex h-full w-full flex-col overflow-hidden rounded-[28px] p-6 md:p-7 lg:rounded-[32px] lg:p-9 ${offer.theme.card} ${
                    rising === i ? "offer-rise" : ""
                  }`}
                  onAnimationEnd={() => setRising((r) => (r === i ? null : r))}
                >
                  {offer.theme.bg && (
                    <Image
                      src={offer.theme.bg}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 470px, 380px"
                      className="pointer-events-none object-cover"
                    />
                  )}
                  <div className="relative flex h-full flex-col">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-[30px] leading-none md:text-[34px] lg:text-[44px]">{pad(i + 1)}</span>
                      <span className={`rounded-[40px] px-4 py-2 text-[13px] font-medium uppercase tracking-[0.08em] lg:text-[14px] ${offer.theme.chip}`}>
                        {offer.tag}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-[32px] leading-[1.1] tracking-[-0.02em] md:text-[36px] lg:mt-9 lg:text-[48px]">
                      {offer.title}
                    </h3>
                    <p className={`mt-3 text-[15px] leading-[23px] md:text-[16px] md:leading-[25px] lg:mt-4 lg:text-[18px] lg:leading-[28px] ${offer.theme.muted}`}>
                      {offer.text}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2 lg:mt-7 lg:gap-[10px]">
                      {offer.items.map((item) => (
                        <li key={item} className={`rounded-[40px] px-3 py-[6px] text-[13px] md:text-[14px] lg:px-4 lg:py-2 lg:text-[16px] ${offer.theme.chip}`}>
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                      <Link
                        href={offer.page ?? "/contact"}
                        tabIndex={isFront ? 0 : -1}
                        className={`btn-hover flex h-[46px] items-center justify-center rounded-[80px] px-6 text-[15px] font-semibold capitalize tracking-[0.01em] lg:h-[52px] lg:px-8 lg:text-[16px] ${offer.theme.cta}`}
                      >
                        Discuss This Offer
                      </Link>
                      <span className={`text-[13px] lg:text-[15px] ${offer.theme.muted}`}>
                        {pad(i + 1)} / {pad(OFFERS.length)}
                      </span>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls: previous / next and a chip per offer. All of them bring that offer to the front. */}
      <div className="relative z-20 mt-10 flex flex-col items-center gap-5 lg:mt-14">
        <div className="flex flex-wrap items-center justify-center gap-2 lg:gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous offer"
            className="btn-hover flex size-11 items-center justify-center rounded-full border border-black/80 text-[18px] lg:size-12"
          >
            ←
          </button>
          {OFFERS.map((offer, i) => (
            <button
              key={offer.id}
              type="button"
              onClick={() => select(i)}
              aria-pressed={front === i}
              className={`btn-hover h-11 rounded-[40px] border px-4 text-[14px] transition-colors duration-300 lg:h-12 lg:px-6 lg:text-[16px] ${
                front === i ? "border-lime bg-lime text-black" : "border-black/20 bg-white/60 text-[#222] hover:border-black/60"
              }`}
            >
              {offer.title}
            </button>
          ))}
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next offer"
            className="btn-hover flex size-11 items-center justify-center rounded-full border border-black/80 text-[18px] lg:size-12"
          >
            →
          </button>
        </div>
        <p className="text-center text-[14px] text-[#6f7781] lg:text-[16px]">
          Drag, swipe or click a card to bring it forward
        </p>
        <p className="sr-only" aria-live="polite">
          {OFFERS[front].title} selected
        </p>
      </div>
    </div>
  );
}
