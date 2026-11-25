"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

/**
 * A real 3D brand guidelines book: hard cover, spine and a block of pages.
 * Desktop (mouse): the cover opens as the book scrolls up the screen and closes
 * again on scrolling back. Touch screens: tap to open, tap again to close.
 * The open amount lives in --open (0 closed, 1 open) and is eased every frame.
 */
export default function Book3D() {
  const rootRef = useRef<HTMLDivElement>(null);
  const target = useRef(0);
  const kickRef = useRef<() => void>(() => {});
  const [mode, setMode] = useState<"scroll" | "tap">("tap");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const scrollMode = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMode(scrollMode ? "scroll" : "tap");

    let current = 0;
    let raf = 0;

    const frame = () => {
      raf = 0;
      if (scrollMode) {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        // Closed while the whole book is first in view (centre low on the screen),
        // fully open once its centre passes the middle; reverses on scrolling back.
        const centre = r.top + r.height / 2;
        target.current = Math.min(1, Math.max(0, (vh * 0.7 - centre) / (vh * 0.3)));
      }
      const t = target.current;
      current = reduced ? t : current + (t - current) * 0.1;
      if (Math.abs(t - current) < 0.001) current = t;
      el.style.setProperty("--open", current.toFixed(4));
      el.dataset.open = current > 0.5 ? "true" : "false";
      if (current !== t) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    kickRef.current = kick;

    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) kick();
    });
    io.observe(el);
    if (scrollMode) {
      window.addEventListener("scroll", kick, { passive: true });
      window.addEventListener("resize", kick);
    }
    kick();

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, []);

  const toggle = () => {
    if (mode !== "tap") return;
    const next = !open;
    setOpen(next);
    target.current = next ? 1 : 0;
    kickRef.current();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  const tap = mode === "tap";
  return (
    <div
      ref={rootRef}
      className="book-stage"
      data-mode={mode}
      role={tap ? "button" : undefined}
      tabIndex={tap ? 0 : undefined}
      aria-pressed={tap ? open : undefined}
      aria-label={tap ? (open ? "Close the brand guidelines book" : "Open the brand guidelines book") : "Brand guidelines book, opens as you scroll"}
      onClick={toggle}
      onKeyDown={tap ? onKey : undefined}
    >
      <div className="book">
        <div className="book-back" />
        <div className="book-block">
          <div className="book-page">
            <span className="book-page-kicker">Webixus · Brand Studio</span>
            <span className="book-page-title">Brand Guidelines</span>
            <span className="book-page-sub">Logo · Colour · Typography · Voice</span>
          </div>
          <div className="book-edge book-edge-right" />
          <div className="book-edge book-edge-top" />
          <div className="book-edge book-edge-bottom" />
        </div>
        <div className="book-spine" />
        <div className="book-cover">
          <div className="book-cover-front">
            <span className="book-cover-meta">
              Webixus
              <br />
              Brand Studio
            </span>
            <span className="book-cover-title">
              Brand
              <br />
              Guidelines
            </span>
            <svg className="book-cover-mark" viewBox="0 0 120 50" aria-hidden>
              <path d="M0 50 L0 22 C10 6 22 6 30 20 C36 30 44 30 50 18 C58 4 70 4 78 18 C84 28 92 28 98 16 C104 6 114 6 120 14 L120 50 Z" />
            </svg>
          </div>
          <div className="book-cover-inner">
            <span>Webixus</span>
          </div>
        </div>
      </div>
      <span className="book-hint" aria-hidden>
        {tap ? (open ? "Tap to close" : "Tap to open") : "Scroll to open"}
      </span>
    </div>
  );
}
