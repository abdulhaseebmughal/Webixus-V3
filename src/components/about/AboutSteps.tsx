"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Video } from "@/components/icons";
import { WORK_STEPS } from "@/data/about";
import Eyebrow, { H2 } from "@/components/about/Eyebrow";

/**
 * About: how we work. The four steps as a row of cards, each with a small picture of that step.
 *
 * Desktop: the section stays in place while the page scrolls, and the scroll moves the row of cards sideways until the
 * last card is in view; then the page carries on. The arrows jump one card. All measuring is done in the page's own
 * pixels, so the canvas zoom (globals.css, --canvas-zoom) does not matter. Phones and tablets, reduced motion, or a
 * window too short for the section: a normal row that is swiped (or moved with the arrows).
 *
 * The pictures only show what really happens: the Growth Check starts with who you are (the same roles and stages as
 * the real check), the first call is with Abdul, the build does what the step text says, and nothing goes live until
 * you switch it on. They play once when their card comes into view (globals.css, .step-*).
 */

const card = "w-full max-w-[270px] rounded-[18px] bg-white p-4 shadow-[0_10px_30px_rgba(0,0,0,0.06)]";

function GrowthCheckPic() {
  return (
    <div className={card}>
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-black/45">First tell us who you are</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {["Advisor", "Founder", "Coach"].map((r) => (
          <span key={r} className={`rounded-full border px-3 py-1 text-[13px] ${r === "Founder" ? "step-pick border-lime bg-lime" : "border-black/15"}`}>
            {r}
          </span>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-4 gap-1.5">
        {["Role", "Goal", "Problem", "Plan"].map((t, i) => (
          <span key={t}>
            <span className="block h-1 overflow-hidden rounded-full bg-black/10">{i === 0 && <span className="step-fill block h-full bg-lime" />}</span>
            <span className="mt-1.5 block text-[11px] text-black/50">{t}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function FirstCallPic() {
  return (
    <div className={`${card} flex items-center gap-3`}>
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-black text-lime">
        <Video className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[14px] font-semibold leading-5">Call with Abdul</span>
        <span className="block text-[12px] leading-4 text-black/55">First call</span>
      </span>
      <span className="step-wave flex h-9 shrink-0 items-center gap-[3px] rounded-full bg-lime px-2.5">
        {[0, 1, 2, 3].map((i) => (
          <i key={i} className="block h-4 w-[3px] rounded-full bg-black" style={{ animationDelay: `${i * 0.13}s` }} />
        ))}
      </span>
    </div>
  );
}

function BuildPic() {
  return (
    <ul className={`${card} space-y-3`}>
      {["Gets you found", "Answers in your voice", "Books the right clients"].map((t, i) => (
        <li key={t} className="flex items-center gap-2.5 text-[14px] leading-5">
          <span className="relative size-5 shrink-0 rounded-full border border-black/20">
            <span className="step-tick absolute -inset-px flex items-center justify-center rounded-full bg-lime" style={{ transitionDelay: `${0.8 + i * 0.45}s` }}>
              <Check className="size-3" strokeWidth={3} />
            </span>
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

function ApprovePic() {
  return (
    <div className={card}>
      <div className="flex items-center justify-between">
        <span className="text-[14px] font-semibold">Go live</span>
        <span className="step-switch relative h-7 w-12 rounded-full bg-lime">
          <span className="step-knob absolute left-[23px] top-[3px] size-[22px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.25)]" />
        </span>
      </div>
      <span className="mt-3 grid text-[13px] leading-5">
        <span className="step-off col-start-1 row-start-1 text-black/50">Waiting for your yes</span>
        <span className="step-on col-start-1 row-start-1 flex items-center gap-1.5 font-semibold">
          <span className="size-2 rounded-full bg-[#2fa84f]" />
          Live
        </span>
      </span>
    </div>
  );
}

const PICS = [GrowthCheckPic, FirstCallPic, BuildPic, ApprovePic];

/** The page's zoom on desktop (the 1920 canvas scaled to the window), 1 below 1280px */
function canvasZoom() {
  if (window.innerWidth < 1280) return 1;
  return parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--canvas-zoom")) || 1;
}

/** The card border lights up in lime where the pointer is */
function glow(e: PointerEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const z = r.width / el.offsetWidth || 1;
  el.style.setProperty("--glow-x", `${(e.clientX - r.left) / z}px`);
  el.style.setProperty("--glow-y", `${(e.clientY - r.top) / z}px`);
}

export default function AboutSteps() {
  const space = useRef<HTMLDivElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const state = useRef({ pinned: false, max: 0, top: 0, edges: "10" });
  const [pinned, setPinned] = useState(false);
  const [edges, setEdges] = useState<[boolean, boolean]>([true, false]);

  useEffect(() => {
    const s = state.current;
    const sp = space.current!;
    const st = sticky.current!;
    const rl = rail.current!;
    const tr = track.current!;
    const wide = window.matchMedia("(min-width: 1024px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const showEdges = (start: boolean, end: boolean) => {
      const key = `${+start}${+end}`;
      if (key === s.edges) return;
      s.edges = key;
      setEdges([start, end]);
    };

    // How far along the pinned stretch the page is, 0 to 1. Both rects are in window pixels, so the zoom cancels out.
    const progress = () => {
      const a = sp.getBoundingClientRect();
      const b = st.getBoundingClientRect();
      const range = a.height - b.height;
      return range > 0 ? Math.min(1, Math.max(0, (b.top - a.top) / range)) : 0;
    };

    const paint = () => {
      raf = 0;
      if (!s.pinned) {
        showEdges(rl.scrollLeft <= 1, rl.scrollLeft >= rl.scrollWidth - rl.clientWidth - 1);
        return;
      }
      const p = progress();
      tr.style.transform = `translate3d(${(-p * s.max).toFixed(1)}px,0,0)`;
      showEdges(p <= 0.002, p >= 0.998);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    const measure = () => {
      tr.style.transform = "";
      const z = canvasZoom();
      const max = Math.max(0, tr.scrollWidth - rl.clientWidth);
      const h = st.offsetHeight;
      const vh = window.innerHeight / z;
      const pin = wide.matches && !still.matches && max > 0 && h <= vh - 120;
      s.pinned = pin;
      s.max = max;
      setPinned(pin);
      if (pin) {
        // Centred in the window, below the 98px header. The extra height is the sideways distance, scrolled at 1.6x.
        s.top = Math.max(110, (vh - h) / 2);
        st.style.top = `${s.top}px`;
        sp.style.height = `${Math.round(h + max * 1.6)}px`;
      } else {
        st.style.top = "";
        sp.style.height = "";
      }
      paint();
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(st);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    rl.addEventListener("scroll", onScroll, { passive: true });
    wide.addEventListener("change", measure);
    still.addEventListener("change", measure);
    void document.fonts?.ready.then(measure);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      rl.removeEventListener("scroll", onScroll);
      wide.removeEventListener("change", measure);
      still.removeEventListener("change", measure);
    };
  }, []);

  /** One card forward or back: on desktop by scrolling the page along the pinned stretch, otherwise by moving the row */
  const step = (dir: 1 | -1) => {
    const s = state.current;
    const first = track.current?.children[0] as HTMLElement | undefined;
    const second = track.current?.children[1] as HTMLElement | undefined;
    const by = first && second ? second.offsetLeft - first.offsetLeft : 400;
    if (!s.pinned) {
      rail.current?.scrollBy({ left: dir * by, behavior: "smooth" });
      return;
    }
    const sp = space.current!.getBoundingClientRect();
    const st = sticky.current!.getBoundingClientRect();
    const range = sp.height - st.height;
    const z = canvasZoom();
    const now = range > 0 ? Math.min(1, Math.max(0, (st.top - sp.top) / range)) : 0;
    const next = Math.min(1, Math.max(0, now + (dir * by) / s.max));
    // The page scroll at which the progress is `next`: the stretch starts when its top reaches the sticky top.
    const startY = sp.top + window.scrollY - s.top * z;
    window.scrollTo({ top: startY + next * range, behavior: "smooth" });
  };

  return (
    <section data-tour="process" id="how-we-work" className="w-full scroll-mt-24 bg-white py-16 lg:py-[120px]">
      <div ref={space} className="relative">
        <div ref={sticky} className={pinned ? "sticky" : "relative"}>
          {/* Heading on the left, the arrows on the right */}
          <div className="flex items-end justify-between gap-8 px-6 lg:px-[200px]">
            <div>
              <Eyebrow>How we work</Eyebrow>
              <h2 data-reveal data-reveal-delay="100" className={`mt-5 max-w-[900px] ${H2}`}>
                From Your First Question to Booked Calls in Four Steps
              </h2>
            </div>
            <div className="hidden shrink-0 gap-3 sm:flex">
              <button
                type="button"
                onClick={() => step(-1)}
                disabled={edges[0]}
                aria-label="Previous step"
                className="flex size-12 items-center justify-center rounded-full border border-black/20 transition-[background-color,color,opacity] hover:bg-black hover:text-white disabled:pointer-events-none disabled:opacity-35"
              >
                <ArrowLeft className="size-5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                disabled={edges[1]}
                aria-label="Next step"
                className="flex size-12 items-center justify-center rounded-full border border-black/20 transition-[background-color,color,opacity] hover:bg-black hover:text-white disabled:pointer-events-none disabled:opacity-35"
              >
                <ArrowRight className="size-5" aria-hidden />
              </button>
            </div>
          </div>

          {/* The row of cards. It runs to the edges of the window; the side padding keeps the first and last card in line with the text */}
          <div
            ref={rail}
            className={`mt-10 lg:mt-14 ${pinned ? "overflow-hidden" : "snap-x snap-mandatory overflow-x-auto scroll-px-6 [scrollbar-width:none] lg:scroll-px-[200px] [&::-webkit-scrollbar]:hidden"}`}
          >
            <ol ref={track} className="flex w-max gap-4 px-6 py-3 will-change-transform lg:gap-5 lg:px-[200px]">
              {WORK_STEPS.map((s, i) => {
                const Pic = PICS[i];
                return (
                  <li key={s.title} data-reveal data-reveal-delay={i * 100} className="w-[82vw] max-w-[380px] shrink-0 snap-start lg:w-[470px] lg:max-w-none">
                    <div onPointerMove={glow} className="step-card flex h-full flex-col rounded-[28px] border border-black/10 bg-white p-3">
                      {Pic && (
                        <div aria-hidden className="flex h-[220px] items-center justify-center rounded-[20px] bg-cream px-5 lg:h-[270px]">
                          <Pic />
                        </div>
                      )}
                      <div className="px-4 pb-5 pt-6 lg:px-6 lg:pb-7 lg:pt-7">
                        <h3 className="font-serif text-[26px] font-medium leading-[34px] tracking-[-0.012em] lg:text-[30px] lg:leading-[36px]">{s.title}</h3>
                        <p className="mt-3 max-w-[360px] text-[17px] leading-[27px] text-black/70">
                          {s.mark && (
                            <>
                              <span className="bg-lime box-decoration-clone px-1 font-semibold text-black">{s.mark}</span>{" "}
                            </>
                          )}
                          <span>{s.text}</span>
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
