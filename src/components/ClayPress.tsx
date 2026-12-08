"use client";

import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";

/**
 * The surface of one clay card (see ClaySteps). With a mouse the card sinks where the cursor presses: it tilts
 * toward that point and gives a little (scale), on a soft spring so it settles like clay. It also sets --mx and
 * --my for the dent painted in globals.css. Touch, pen and reduced motion do nothing.
 *
 * The tilt is moved here frame by frame instead of with a CSS transition on purpose. While a CSS transform
 * transition runs, the browser cannot tell where the card will be, so it treats the content after it as
 * overlapping and keeps adding and removing layers; that is what made the text of other parts flicker.
 */
const TILT = 5; // degrees at the card's edge
const PRESS = 0.015; // how much the card gives under the cursor
const STIFF = 0.09; // spring pull toward the target, per 60 fps frame
const DAMP = 0.74; // velocity kept per frame (below 1, a slight soft overshoot)

type Axis = { x: number; v: number; to: number };

export default function ClayPress({ className, style, children }: { className?: string; style?: CSSProperties; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const axes = useRef({ rx: { x: 0, v: 0, to: 0 } as Axis, ry: { x: 0, v: 0, to: 0 } as Axis, p: { x: 0, v: 0, to: 0 } as Axis });
  const raf = useRef(0);
  const last = useRef(0);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const frame = (now: number) => {
    const el = ref.current;
    if (!el) return;
    // Step the springs in 60 fps steps so the feel is the same on any screen
    const steps = Math.min(4, Math.max(1, Math.round((now - (last.current || now - 16.7)) / 16.7)));
    last.current = now;
    const a = axes.current;
    let moving = false;
    for (const ax of [a.rx, a.ry, a.p]) {
      for (let i = 0; i < steps; i++) {
        ax.v = (ax.v + (ax.to - ax.x) * STIFF) * DAMP;
        ax.x += ax.v;
      }
      if (Math.abs(ax.to - ax.x) > 0.001 || Math.abs(ax.v) > 0.001) moving = true;
      else ax.x = ax.to;
    }
    el.style.transform = `perspective(1100px) rotateX(${a.rx.x.toFixed(3)}deg) rotateY(${a.ry.x.toFixed(3)}deg) scale(${(1 - a.p.x * PRESS).toFixed(4)})`;
    if (moving) raf.current = requestAnimationFrame(frame);
    else {
      raf.current = 0;
      last.current = 0;
      // Fully back at rest: hand the transform back to the stylesheet
      if (a.p.to === 0) el.style.transform = "";
    }
  };

  const start = () => {
    if (!raf.current) raf.current = requestAnimationFrame(frame);
  };

  const press = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const a = axes.current;
    // The point under the cursor goes away from the viewer: the right edge when the cursor is right, the bottom when low
    a.ry.to = (x - 0.5) * 2 * TILT;
    a.rx.to = (0.5 - y) * 2 * TILT;
    a.p.to = 1;
    el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    start();
  };

  const release = () => {
    const a = axes.current;
    a.rx.to = 0;
    a.ry.to = 0;
    a.p.to = 0;
    start();
  };

  return (
    <div ref={ref} onPointerMove={press} onPointerLeave={release} className={className} style={style}>
      {children}
    </div>
  );
}
