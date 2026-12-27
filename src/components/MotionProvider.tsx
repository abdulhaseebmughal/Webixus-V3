"use client";

import { useEffect } from "react";

/**
 * Drives the site-wide scroll animations:
 *  - [data-reveal]          fades/rises in when it enters the viewport
 *  - [data-reveal-delay=ms] optional stagger delay
 *  - [data-parallax=speed]  moves slightly against the scroll (desktop only)
 *  - section, footer        get data-offscreen while well off screen, which pauses their looping CSS animations
 *                           (globals.css): unseen, they still woke the page up or repainted it on every frame
 *  - SVG drawings with their own animations (animateMotion) are paused the same way while off screen
 * New elements (client-side navigation) are picked up automatically.
 */
export default function MotionProvider() {
  useEffect(() => {
    (window as unknown as { __motion?: boolean }).__motion = true;
    const root = document.documentElement;
    root.classList.remove("reveal-fallback");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Everything that has been shown once. React can rewrite an element's class list later (a re-render whose class
    // name changed, or a hot reload in dev), which drops is-visible; these elements get it straight back.
    const shown = new WeakSet<Element>();

    const reveal = (el: HTMLElement) => {
      shown.add(el);
      const delay = Number(el.dataset.revealDelay || 0);
      if (delay) el.style.transitionDelay = `${delay}ms`;
      const wait = delay || parseInt(el.style.transitionDelay || "0", 10) || 0;
      el.classList.add("is-visible");
      // Clear the delay afterwards so hover effects respond instantly.
      window.setTimeout(() => {
        el.style.transitionDelay = "";
      }, wait + 900);
    };

    const io = new IntersectionObserver(
      (entries) => {
        // Everything that arrives in the same frame is revealed top to bottom, a beat apart, so a row of cards
        // flows in instead of popping together. An element with its own data-reveal-delay keeps that delay.
        const batch = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
        batch.forEach((e, i) => {
          const el = e.target as HTMLElement;
          if (!el.dataset.revealDelay && batch.length > 1) el.style.transitionDelay = `${Math.min(i, 5) * 70}ms`;
          reveal(el);
          io.unobserve(el);
        });
      },
      // Start a little before the element enters, so its fade is under way (not just beginning) as it comes into
      // view. No negative bottom margin: elements at the very end of the page must still be able to reveal.
      { threshold: 0, rootMargin: "0px 0px 7% 0px" },
    );

    const offIo = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute("data-offscreen", !e.isIntersecting)),
      { rootMargin: "300px 0px" },
    );
    const sections = new WeakSet<Element>();
    // SVG's own animations (the travelling dots) cannot be paused from CSS: the whole drawing pauses instead
    const smilIo = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const svg = e.target as SVGSVGElement;
          if (e.isIntersecting) svg.unpauseAnimations();
          else svg.pauseAnimations();
        }),
      { rootMargin: "300px 0px" },
    );
    const drawings = new WeakSet<Element>();

    // The elements that move or fill with scroll. Looked up when the page changes, not on every scroll frame.
    const watched = new WeakSet<Element>();
    let par: HTMLElement[] = [];
    let prog: HTMLElement[] = [];
    const scan = () => {
      // Remember what this run is already watching in memory, not in the DOM: React Strict Mode (dev)
      // runs this effect twice, and a marker left on the elements by the first run would stop the
      // second run from ever observing them, so nothing would reveal.
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)").forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        if (reduced) {
          shown.add(el);
          el.classList.add("is-visible");
        } else io.observe(el);
      });
      document.querySelectorAll("section, footer").forEach((el) => {
        if (sections.has(el)) return;
        sections.add(el);
        offIo.observe(el);
      });
      document.querySelectorAll<SVGElement>("animateMotion, animateTransform, animate").forEach((a) => {
        let svg = a.ownerSVGElement;
        while (svg?.ownerSVGElement) svg = svg.ownerSVGElement;
        if (!svg || drawings.has(svg)) return;
        drawings.add(svg);
        smilIo.observe(svg);
      });
      par = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
      prog = [...document.querySelectorAll<HTMLElement>("[data-scroll-progress]")];
    };
    scan();

    // Re-scan on DOM changes (client navigation) and refresh scroll-driven values.
    // Coalesced to one scan per frame: a burst of DOM changes (hydration, a chart or canvas mounting) costs one pass.
    let scanQueued = false;
    const mo = new MutationObserver((records) => {
      let added = false;
      for (const r of records) {
        if (r.type === "childList") added = true;
        else if (shown.has(r.target as Element) && !(r.target as Element).classList.contains("is-visible")) {
          (r.target as Element).classList.add("is-visible");
        }
      }
      if (!added || scanQueued) return;
      scanQueued = true;
      requestAnimationFrame(() => {
        scanQueued = false;
        scan();
        if (!reduced) onScroll();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });

    // Parallax and scroll progress. Every element is measured first and only then written to,
    // and only values that actually changed are written, so scrolling never forces repeated layouts.
    let raf = 0;
    const lastP = new WeakMap<HTMLElement, string>();
    const parallax = () => {
      raf = 0;
      const vh = window.innerHeight;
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
      offIo.disconnect();
      smilIo.disconnect();
      mo.disconnect();
      fillMo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
