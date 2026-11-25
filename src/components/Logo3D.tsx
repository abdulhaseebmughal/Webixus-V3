"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import Image from "next/image";

/**
 * A logo printed on a solid 3D tile. Visitors drag it (mouse or touch) to turn it
 * any way they like; it keeps spinning a little after release and sways gently
 * when left alone. Arrow keys turn it too.
 */
export default function Logo3D({ src, alt, cover = false }: { src: string; alt: string; cover?: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const turn = useRef<(dx: number, dy: number) => void>(() => {});

  useEffect(() => {
    const stage = stageRef.current;
    const box = boxRef.current;
    if (!stage || !box) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rx = -14;
    let ry = 26;
    let vx = 0;
    let vy = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let visible = false;
    let raf = 0;
    const phase = Math.random() * Math.PI * 2;

    const render = (now: number) => {
      raf = 0;
      if (!dragging) {
        rx += vx;
        ry += vy;
        vx *= 0.94;
        vy *= 0.94;
        if (Math.abs(vx) < 0.01) vx = 0;
        if (Math.abs(vy) < 0.01) vy = 0;
      }
      const sway = reduced || dragging ? 0 : Math.sin(now / 1700 + phase) * 7;
      box.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${(ry + sway).toFixed(2)}deg)`;
      if (visible && (!reduced || dragging || vx || vy)) raf = requestAnimationFrame(render);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    turn.current = (dx, dy) => {
      ry += dx;
      rx += dy;
      kick();
    };

    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      vx = vy = 0;
      stage.dataset.dragging = "true";
      stage.setPointerCapture(e.pointerId);
      kick();
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = (e.clientX - lastX) * 0.6;
      const dy = (e.clientY - lastY) * 0.6;
      lastX = e.clientX;
      lastY = e.clientY;
      ry += dx;
      rx -= dy;
      vy = dx;
      vx = -dy;
      kick();
    };
    const up = () => {
      dragging = false;
      delete stage.dataset.dragging;
      kick();
    };

    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) kick();
    });
    io.observe(stage);
    render(performance.now());

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", up);
      stage.removeEventListener("pointercancel", up);
    };
  }, []);

  const onKey = (e: KeyboardEvent) => {
    const step: Record<string, [number, number]> = {
      ArrowLeft: [-20, 0],
      ArrowRight: [20, 0],
      ArrowUp: [0, 20],
      ArrowDown: [0, -20],
    };
    const s = step[e.key];
    if (!s) return;
    e.preventDefault();
    turn.current(s[0], s[1]);
  };

  const face = (
    <span className="relative block h-full w-full">
      <Image src={src} alt="" fill sizes="(min-width: 1280px) 320px, 45vw" className={`pointer-events-none ${cover ? "object-cover" : "object-contain p-[12%] mix-blend-multiply"}`} draggable={false} />
    </span>
  );

  return (
    <div
      ref={stageRef}
      role="img"
      aria-label={`${alt}. Drag or use the arrow keys to turn it.`}
      tabIndex={0}
      onKeyDown={onKey}
      className="logo3d-stage"
    >
      <div ref={boxRef} className="logo3d">
        <div className="logo3d-face logo3d-front">{face}</div>
        <div className="logo3d-face logo3d-back">{face}</div>
        <div className="logo3d-side logo3d-right" />
        <div className="logo3d-side logo3d-left" />
        <div className="logo3d-side logo3d-top" />
        <div className="logo3d-side logo3d-bottom" />
      </div>
      <span aria-hidden className="logo3d-ground" />
    </div>
  );
}
