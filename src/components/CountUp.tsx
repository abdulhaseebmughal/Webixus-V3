"use client";

import { useEffect, useRef, useState } from "react";

/** Counts a value such as "150+" or "98%" up from zero when it scrolls into view. */
export default function CountUp({ value, duration = 1600 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);

  useEffect(() => {
    const m = value.match(/^(\D*)(\d+)(.*)$/);
    const el = ref.current;
    if (!m || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const [, pre, num, post] = m;
    const target = Number(num);
    setText(`${pre}0${post}`);

    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setText(`${pre}${Math.round(target * eased)}${post}`);
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      setText(value);
    };
  }, [value, duration]);

  return (
    <span ref={ref}>
      {text}
    </span>
  );
}
