"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Endless row of review cards that travels along the top of a big circle (the shape of "⁀").
 *
 * The cards are laid out in a straight, evenly spaced row; each frame the row moves left and
 * every card is placed on the circle at the same arc distance from the centre of the screen.
 * The card in the middle is level and highest; cards towards the edges follow the curve,
 * dropping and turning with it, so the whole row reads as one connected, flowing arc.
 * The row holds the reviews twice, so moving it by one copy's width loops seamlessly.
 * Only `transform` is written (no layout reads per frame), so it stays smooth.
 */
const SPEED = 55; // px per second
const MAX_TURN = 0.055; // radians (about 3 degrees) between neighbouring cards
const MIN_TURN = 0.02;
const KEEP_APART = 24; // px of space kept between the bottom corners of neighbouring cards

export default function ReviewMarquee({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = [...track.querySelectorAll<HTMLElement>(".review-card")];
    const copy = track.querySelector<HTMLElement>(".review-copy");
    if (!copy || cards.length < 2) return;

    // Layout facts, measured once and again on resize (all in the page's own, unzoomed pixels).
    let centres: number[] = [];
    let loop = 0;
    let radius = 1;
    let half = 0;
    const measure = () => {
      const w = cards[0].offsetWidth;
      const h = cards[0].offsetHeight;
      centres = cards.map((c) => c.offsetLeft + c.offsetWidth / 2);
      const pitch = centres[1] - centres[0];
      // Turn between neighbours: as large as the gap allows without their corners touching.
      const turn = Math.max(MIN_TURN, Math.min(MAX_TURN, (pitch - w - KEEP_APART) / h));
      radius = pitch / turn;
      loop = copy.offsetWidth;
      half = root.clientWidth / 2;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    ro.observe(cards[0]);

    let x = 0;
    let last = 0;
    let raf = 0;
    let visible = true;
    let hovering = false;

    const frame = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(now - last, 50) / 1000 : 0;
      last = now;

      // Holds still on hover and while a client video is open on top of it
      if (!hovering && !document.documentElement.hasAttribute("data-video-open")) {
        x -= SPEED * dt;
        if (x <= -loop) x += loop;
        track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      }

      for (let i = 0; i < cards.length; i++) {
        const s = centres[i] + x - half; // straight-line distance from the screen centre
        const a = s / radius; // the same distance measured along the circle, as an angle
        const dx = radius * Math.sin(a) - s;
        const dy = radius * (1 - Math.cos(a));
        cards[i].style.transform = `translate3d(${dx.toFixed(2)}px,${dy.toFixed(2)}px,0) rotate(${a.toFixed(5)}rad)`;
      }

      if (visible) raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (!raf && visible) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) start();
      },
      { rootMargin: "200px" },
    );
    io.observe(root);

    const onEnter = () => (hovering = true);
    const onLeave = () => (hovering = false);
    const fine = window.matchMedia("(hover: hover)").matches;
    if (fine) {
      root.addEventListener("pointerenter", onEnter);
      root.addEventListener("pointerleave", onLeave);
    }

    start();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={rootRef} data-reveal className="review-marquee mt-4 pb-16 pt-8 lg:mt-0 lg:pb-20">
      <div ref={trackRef} className="review-track relative flex w-max will-change-transform">
        {children}
      </div>
    </div>
  );
}
