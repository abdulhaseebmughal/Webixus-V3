"use client";

import { useEffect } from "react";

/**
 * Drives the site-wide scroll animations:
 *  - [data-reveal]          fades/rises in when it enters the viewport
 *  - [data-reveal-delay=ms] optional stagger delay
 *  - [data-parallax=speed]  moves slightly against the scroll (desktop only)
 * New elements (client-side navigation) are picked up automatically.
 */
export default function MotionProvider() {
  useEffect(() => {
    (window as unknown as { __motion?: boolean }).__motion = true;
    const root = document.documentElement;
    root.classList.remove("reveal-fallback");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const reveal = (el: HTMLElement) => {
      const delay = Number(el.dataset.revealDelay || 0);
      if (delay) el.style.transitionDelay = `${delay}ms`;
      el.classList.add("is-visible");
      // Clear the delay afterwards so hover effects respond instantly.
      window.setTimeout(() => {
        el.style.transitionDelay = "";
      }, delay + 1000);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            reveal(e.target as HTMLElement);
            io.unobserve(e.target);
          }
        }
      },
      // No negative bottom margin: elements at the very end of the page must still be able to reveal.
      { threshold: 0.1 },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible):not([data-observed])").forEach((el) => {
        el.dataset.observed = "";
        if (reduced) el.classList.add("is-visible");
        else io.observe(el);
      });
    };
    scan();

    // Re-scan on DOM changes (client navigation) and refresh scroll-driven values.
    const mo = new MutationObserver(() => {
      scan();
      if (!reduced) onScroll();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // Parallax and scroll progress. Every element is measured first and only then written to,
    // and only values that actually changed are written, so scrolling never forces repeated layouts.
    let raf = 0;
    const lastP = new WeakMap<HTMLElement, string>();
    const parallax = () => {
      raf = 0;
      const vh = window.innerHeight;
      const par = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
      const prog = [...document.querySelectorAll<HTMLElement>("[data-scroll-progress]")];
      const parRects = par.map((el) => el.getBoundingClientRect());
      const progRects = prog.map((el) => el.getBoundingClientRect());

      par.forEach((el, i) => {
        const r = parRects[i];
        // Remove the offset already applied so the measurement doesn't feed back into itself.
        const prev = Number(el.dataset.py || 0);
        const top = r.top - prev;
        if (!r.height || top + r.height < -200 || top > vh + 200) return;
        const speed = Number(el.dataset.parallax || 0);
        const offset = ((top + r.height / 2 - vh / 2) * -speed).toFixed(1);
        if (el.dataset.py === offset) return;
        el.dataset.py = offset;
        el.style.translate = `0 ${offset}px`;
      });
      // Scroll progress: --p goes 0 → 1 while the element travels up through the viewport.
      // Text words and brand marks read it to fill in colour as the visitor scrolls.
      prog.forEach((el, i) => {
        const r = progRects[i];
        if (!r.height) return;
        const p = Math.min(1, Math.max(0, (vh * 0.88 - r.top) / (vh * 0.3 + r.height * 0.9))).toFixed(3);
        if (lastP.get(el) === p) return;
        lastP.set(el, p);
        el.style.setProperty("--p", p);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(parallax);
    };
    // Reduced motion: show scroll-filled content in its final state straight away.
    const fill = () =>
      document.querySelectorAll<HTMLElement>("[data-scroll-progress]").forEach((el) => el.style.setProperty("--p", "1"));
    const fillMo = new MutationObserver(fill);
    if (reduced) {
      fill();
      fillMo.observe(document.body, { childList: true, subtree: true });
    } else {
      parallax();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }

    return () => {
      io.disconnect();
      mo.disconnect();
      fillMo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
