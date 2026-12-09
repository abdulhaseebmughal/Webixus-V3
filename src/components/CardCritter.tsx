"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import FuzzyCritter, { type CritterApi, type CritterEyes, type CritterShape } from "@/components/ui/fuzzy-critter";

// The chat (and its code) is only fetched the first time someone opens it.
const CritterChat = dynamic(() => import("@/components/CritterChat"), { ssr: false });

/** Each card has its own thought, so the mascots on one page do not all think the same line */
const THOUGHTS: Record<string, string> = {
  "Train On Your Voice": "Can your site talk like you?",
  "AI Driven SaaS Product (EMS)": "What would you automate?",
  "CRM & lead funnels": "Where do your leads go?",
  "Business Website": "Is your site fast enough?",
  "Brand Portfolio": "Does your work shine?",
  "Brand Strategy": "How should your brand feel?",
  "Logo & Visual Identity": "Is your logo memorable?",
  "Brand Guidelines": "Is your brand consistent?",
  "Brand Collateral Design": "What do clients take home?",
  "Long Form": "Which story is next?",
  "Reels & Short Videos": "Which reel is next?",
  "UGC": "Who could tell your story?",
  "AI powered content": "What could AI make for you?",
  "Paid Ads Management": "Where is your next client?",
  "SEO & AI search (AEO)": "Can AI find you?",
  "Lead Funnels & B2B Outreach": "Who should hear from you?",
  "Analytics & Reporting": "Which numbers matter?",
};

/** What the mascot seems to be thinking about: its own card first, then the kind of service */
function thoughtFor(label: string, title = "") {
  if (THOUGHTS[title]) return THOUGHTS[title];
  const l = label.toLowerCase();
  if (l.includes("ai")) return "What could AI do for you?";
  if (l.includes("content")) return "Which video is next?";
  if (l.includes("web")) return "Is your site fast enough?";
  if (l.includes("brand")) return "How should your brand feel?";
  if (l.includes("market")) return "Where is your next client?";
  return "What are you building?";
}

const DESKTOP_SIZE = 190;
const COMPACT_SIZE = 100; // tablets and phones: a smaller creature perched in the top-right corner
const GRAVITY = 2600;

/** Creatures differ card to card; their fur follows the tint of the card they live in. */
const SHAPES: { shape: CritterShape; eyes: CritterEyes; scale: number }[] = [
  { shape: "bean", eyes: "big", scale: 0.8 },
  { shape: "cloud", eyes: "dashes", scale: 1 },
  { shape: "heart", eyes: "pills", scale: 0.95 },
  { shape: "triangle", eyes: "short", scale: 1 },
  { shape: "puff", eyes: "pills", scale: 0.85 },
  { shape: "ball", eyes: "short", scale: 0.95 },
  { shape: "cube", eyes: "short", scale: 1 },
  { shape: "egg", eyes: "big", scale: 0.92 },
  { shape: "flower", eyes: "dashes", scale: 0.92 },
];
const FURS: [string, string][] = [
  ["#7fae2a", "#d9f09a"], // green card
  ["#6f95b3", "#d3e5f1"], // blue card
  ["#c98593", "#f4d6dc"], // rose card
  ["#c9a24a", "#f4e3b0"], // sand card
];

/**
 * A creature that lives inside an expandable solution card (desktop only). It rests beside the summary,
 * drops onto the project text when the card opens, rides back up when it closes, and can be grabbed and
 * thrown anywhere inside the card. The card itself must be `position: relative`.
 */
export default function CardCritter({
  open,
  variant,
  seed,
  solution,
  tint,
  chatText,
}: {
  open: boolean;
  variant: number;
  seed: number;
  solution: { id: string; title: string; label: string };
  tint: string;
  /** Optional first line and quick questions for its chat */
  chatText?: { greeting: string; suggestions: string[]; thought?: string };
}) {
  const [chat, setChat] = useState(false);
  // Desktop (1280px and up) has a wide empty area to live in; smaller screens get a compact one in the corner.
  const [size, setSize] = useState<number | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const sync = () => setSize(mq.matches ? DESKTOP_SIZE : COMPACT_SIZE);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const SIZE = size ?? DESKTOP_SIZE;
  const BOX_H = Math.round(SIZE * 1.3);
  const FOOT = SIZE * 0.1 - 2; // feet sit this far above the bottom of the creature's box
  const compact = SIZE < 150;
  const look = { ...SHAPES[variant % SHAPES.length], colors: FURS[variant % FURS.length] };
  const wrapRef = useRef<HTMLDivElement>(null);
  const api = useRef<CritterApi | null>(null);
  const suppress = useRef(false);
  const openRef = useRef(open);
  const wake = useRef<() => void>(() => {});
  const down = useRef<(e: React.PointerEvent<HTMLButtonElement>) => void>(() => {});
  const wasOpen = useRef(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const card = wrap?.parentElement;
    if (!wrap || !card || size === null) return;
    const el: HTMLDivElement = wrap;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    type Mode = "rest" | "fall" | "drag" | "tween";
    const st = { x: 0, y: 0, vx: 0, vy: 0, mode: "rest" as Mode, placed: false, fx: 0.72, userMoved: false };
    let tween: { t: number; x0: number; y0: number; x1: number; y1: number } | null = null;
    let raf = 0, last = 0, awakeUntil = 0;

    const measure = () => {
      const cr = card.getBoundingClientRect();
      const k = cr.width / (card.offsetWidth || 1) || 1;
      const summary = card.querySelector(":scope > button") as HTMLElement;
      // Feet line. Desktop: the creature is centred in the summary. Compact: it stands on the label row, top-right.
      const shelf = compact ? parseFloat(getComputedStyle(summary).paddingTop) + 16 : summary.offsetHeight / 2 + SIZE * 0.36;
      const W = card.offsetWidth, Hc = cr.height / k;
      let ledge: { y: number; x0: number; x1: number } | null = null;
      // It stays where it rests when the card opens. Only once the visitor has picked it up does the text in the open card become a ledge it can land on.
      const led = openRef.current && st.userMoved ? card.querySelector("[data-critter-ledge]") : null;
      if (led) {
        const r = led.getBoundingClientRect();
        ledge = { y: (r.top - cr.top) / k, x0: (r.left - cr.left) / k, x1: (r.right - cr.left) / k };
      }
      return { cr, k, W, Hc, shelf, bottom: Hc - 14, ledge };
    };
    type M = ReturnType<typeof measure>;
    const floorAt = (m: M, cx: number, feet: number) => {
      if (m.ledge && cx >= m.ledge.x0 && cx <= m.ledge.x1) return Math.min(m.ledge.y, m.bottom);
      return feet <= m.shelf + 6 ? m.shelf : m.bottom;
    };
    const paint = () => { el.style.transform = `translate3d(${st.x}px,${st.y}px,0)`; };
    const sleepOk = () => st.mode === "rest" && performance.now() > awakeUntil;
    const kick = (ms = 1800) => {
      awakeUntil = Math.max(awakeUntil, performance.now() + ms);
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
    };

    const home = (m: M) => ({ x: compact ? m.W - SIZE - 14 : Math.max(0, Math.min(m.W - SIZE, m.W * st.fx - SIZE / 2)), y: m.shelf - (BOX_H - FOOT) });

    function step(now: number) {
      raf = 0;
      if (el.offsetParent === null) return; // hidden below the desktop breakpoint
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      const m = measure();
      if (!st.placed) {
        const h = home(m);
        st.x = h.x; st.y = h.y; st.placed = true; st.mode = "rest";
        paint();
      }
      if (st.mode === "tween" && tween) {
        tween.t = Math.min(1, tween.t + dt / 0.75);
        const e = 1 - Math.pow(1 - tween.t, 3);
        st.x = tween.x0 + (tween.x1 - tween.x0) * e;
        st.y = tween.y0 + (tween.y1 - tween.y0) * e - Math.sin(Math.PI * tween.t) * 110;
        if (tween.t >= 1) { st.mode = "rest"; tween = null; st.vx = st.vy = 0; api.current?.thud(0.25); }
      } else if (st.mode !== "drag") {
        // Dropping onto the project text: settle in the middle of that column unless the user placed it
        if (!compact && !st.userMoved && m.ledge) st.x += ((m.ledge.x0 + m.ledge.x1) / 2 - SIZE / 2 - st.x) * Math.min(1, dt * 5);
        const cx = st.x + SIZE / 2, feet = st.y + BOX_H - FOOT;
        const f = floorAt(m, cx, feet);
        if (st.mode === "rest") {
          if (f > feet + 1) st.mode = "fall";
          else if (f < feet - 0.5) st.y = f - (BOX_H - FOOT);
        }
        if (st.mode === "fall") {
          st.vy += GRAVITY * dt;
          st.x += st.vx * dt;
          st.y += st.vy * dt;
          if (st.x < 0) { st.x = 0; st.vx = Math.abs(st.vx) * 0.3; }
          if (st.x > m.W - SIZE) { st.x = m.W - SIZE; st.vx = -Math.abs(st.vx) * 0.3; }
          if (st.y < 0) { st.y = 0; st.vy = Math.abs(st.vy) * 0.3; }
          const f2 = floorAt(m, st.x + SIZE / 2, st.y + BOX_H - FOOT);
          if (st.y + BOX_H - FOOT >= f2) {
            st.y = f2 - (BOX_H - FOOT);
            if (st.vy > 220) api.current?.thud(Math.min(1, st.vy / 1700));
            st.vy = -st.vy * 0.3;
            st.vx *= 0.75;
            if (Math.abs(st.vy) < 140) {
              st.vy = 0;
              if (Math.abs(st.vx) < 8) { st.vx = 0; st.mode = "rest"; }
            }
          }
        }
      }
      paint();
      if (!sleepOk()) raf = requestAnimationFrame(step);
    }

    // ---- grab and throw ----
    const local = (e: PointerEvent) => {
      const cr = card.getBoundingClientRect(), k = cr.width / (card.offsetWidth || 1) || 1;
      return { x: (e.clientX - cr.left) / k, y: (e.clientY - cr.top) / k };
    };
    down.current = (e) => {
      if (reduced || e.button > 0) return;
      e.preventDefault();
      suppress.current = false;
      const p = local(e.nativeEvent), off = { x: p.x - st.x, y: p.y - st.y }, start = p;
      let moved = false, lx = p.x, ly = p.y, lt = performance.now(), vx = 0, vy = 0;
      st.mode = "drag";
      tween = null;
      const move = (ev: PointerEvent) => {
        const q = local(ev), now = performance.now(), dt = Math.max(8, now - lt) / 1000;
        const W = card.offsetWidth, Hc = card.getBoundingClientRect().height / (card.getBoundingClientRect().width / (card.offsetWidth || 1) || 1);
        if (Math.hypot(q.x - start.x, q.y - start.y) > 5) { moved = true; suppress.current = true; }
        vx = vx * 0.5 + ((q.x - lx) / dt) * 0.5;
        vy = vy * 0.5 + ((q.y - ly) / dt) * 0.5;
        lx = q.x; ly = q.y; lt = now;
        st.x = Math.max(0, Math.min(W - SIZE, q.x - off.x));
        st.y = Math.max(0, Math.min(Hc - BOX_H, q.y - off.y));
        api.current?.nudge(vx);
        paint();
      };
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
        const cap = 2200, v = Math.hypot(vx, vy), s = v > cap ? cap / v : 1;
        st.vx = moved ? vx * s : 0;
        st.vy = moved ? vy * s : 0;
        if (moved) { st.fx = (st.x + SIZE / 2) / (card.offsetWidth || 1); st.userMoved = true; }
        st.mode = "fall";
        kick(2500);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
    };

    // ---- the card opening or closing, or its width changing ----
    wake.current = () => {
      const m = measure();
      const isOpen = openRef.current;
      if (!isOpen && wasOpen.current && st.mode !== "drag") {
        const feet = st.y + BOX_H - FOOT;
        if (feet > m.shelf + 6) {
          // it was on the project text or lower: hop back up beside the summary
          const h = home(m);
          tween = { t: 0, x0: st.x, y0: st.y, x1: h.x, y1: h.y };
          st.mode = reduced ? "rest" : "tween";
          if (reduced) { st.x = h.x; st.y = h.y; }
        }
      }
      wasOpen.current = isOpen;
      kick(isOpen ? 2200 : 1400);
    };
    const ro = new ResizeObserver(() => {
      if (st.mode === "rest" && st.placed && !st.userMoved) {
        const m = measure(), h = home(m);
        st.x = h.x;
        st.y = floorAt(m, h.x + SIZE / 2, h.y + BOX_H - FOOT) - (BOX_H - FOOT);
        paint();
      }
      kick(600);
    });
    ro.observe(card);
    kick(400);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size]);

  useEffect(() => {
    openRef.current = open;
    wake.current();
  }, [open]);

  if (size === null) return null;
  return (
    <div ref={wrapRef} className="pointer-events-none absolute left-0 top-0 z-20" style={{ width: SIZE, height: BOX_H, willChange: "transform" }}>
      <FuzzyCritter
        shape={look.shape}
        colors={look.colors}
        eyes={look.eyes}
        scale={look.scale}
        size={SIZE}
        seed={seed}
        api={api}
        suppressClickRef={suppress}
        onActivate={() => setChat(true)}
        onBodyPointerDown={(e) => down.current(e)}
        label={`Ask the ${solution.title} mascot a question. You can also drag it around the card.`}
        className="left-0 top-0"
      />
      {/* Its thoughts: typing dots, then a line about the service, then an invitation to ask */}
      {!chat && !compact && (
        <div aria-hidden className="pointer-events-none absolute" style={{ left: SIZE * 0.66, top: BOX_H * 0.14 }}>
          <div className="crit-bubble">
            <span className="crit-slot"><span className="crit-dots"><i /><i /><i /></span></span>
            <span className="crit-slot">{chatText?.thought ?? thoughtFor(solution.label, solution.title)}</span>
            <span className="crit-slot"><span className="crit-dots"><i /><i /><i /></span></span>
            <span className="crit-slot">Tap me and ask</span>
          </div>
        </div>
      )}
      {chat && (
        <CritterChat
          solution={solution}
          tint={tint}
          look={look}
          greeting={chatText?.greeting}
          suggestions={chatText?.suggestions}
          onClose={() => setChat(false)}
        />
      )}
    </div>
  );
}
