"use client";

import { useEffect, useRef } from "react";
import { isLite } from "@/lib/perf";

/**
 * A crowd of line-art people walking across the bottom of a section, with one person
 * standing still in the middle, bigger and in brand colour: the visitor reads that one as "us".
 *
 * Adapted from Skiper UI "Canvas_Landing_004" (skiper39), which is inspired by
 * https://codepen.io/zadvorsky/pen/xxwbBQV. Illustration: https://www.openpeeps.com/ (CC0).
 * Skiper UI asks for attribution when its free version is used: https://skiper-ui.com
 *
 * Changes from the original: the sprite sheet is served from /public, every person is trimmed to
 * their drawn outline and the people scale with the height of the canvas, the crowd fades into the
 * floor and the standing person runs off the bottom edge (so nobody floats), drawing stops while the
 * canvas is off screen, a still frame is drawn under reduced motion, and the standing person was added.
 */
export interface CrowdCanvasProps {
  /** Sprite sheet: a grid of people, `cols` across and `rows` down. */
  src: string;
  cols?: number;
  rows?: number;
  /** How many people walk at once. */
  count?: number;
  /** The person who stands still in the middle: a cell of the sprite sheet (0 based). */
  hero?: { col: number; row: number };
  /** Colour of the standing person. */
  heroColor?: string;
  /** Colour of the floor the crowd fades into (the section's background). */
  floorColor?: string;
  className?: string;
}

// gsap is loaded on demand, so only its types are referenced here
type Gsap = typeof import("gsap").gsap;
type Walk = ReturnType<Gsap["timeline"]>;

type Peep = {
  /** The drawn part of this person on the sprite sheet (x, y, width, height). */
  rect: [number, number, number, number];
  width: number;
  height: number;
  x: number;
  y: number;
  anchorY: number;
  scaleX: number;
  walk: Walk | null;
};

const rand = (min: number, max: number) => min + Math.random() * (max - min);

export default function CrowdCanvas({
  src,
  cols = 15,
  rows = 7,
  count = 32,
  hero = { col: 5, row: 1 },
  heroColor = "#BCEA3E",
  floorColor = "8,8,8",
  className = "",
}: CrowdCanvasProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let gsap!: Gsap; // loaded on demand (see boot below), so it is not part of the page's first download

    const stage = { width: 0, height: 0 };
    let sheet: ImageBitmap | HTMLImageElement | null = null; // the sprite sheet, unpacked (see prepare)
    const all: Peep[] = [];
    let available: Peep[] = [];
    let crowd: Peep[] = [];
    let heroSprite: HTMLCanvasElement | null = null; // the standing person, tinted and trimmed
    let heroW = 0;
    let heroH = 0;
    let cell = { w: 0, h: 0 };
    let visible = false;
    let ready = false;
    let disposed = false;

    const heroIndex = hero.row * cols + hero.col;

    /** Where a person is actually drawn inside their cell (the cell has empty margins). */
    const outline = (scratch: CanvasRenderingContext2D, from: CanvasImageSource, sx: number, sy: number, sw: number, sh: number) => {
      const w = Math.round(sw);
      const h = Math.round(sh);
      scratch.clearRect(0, 0, w, h);
      scratch.drawImage(from, sx, sy, sw, sh, 0, 0, w, h);
      const d = scratch.getImageData(0, 0, w, h).data;
      let x0 = w, x1 = 0, y0 = h, y1 = 0;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          if (d[(y * w + x) * 4 + 3] > 24) {
            if (x < x0) x0 = x;
            if (x > x1) x1 = x;
            if (y < y0) y0 = y;
            if (y > y1) y1 = y;
          }
        }
      }
      if (x1 <= x0 || y1 <= y0) return { x: 0, y: 0, w, h };
      return { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
    };

    // The standing person in brand colour: white parts take the colour, the black line work stays black.
    // Drawn from the full size picture of their cell (at x, y in it), since they are shown much bigger than the walkers.
    const buildHero = (from: CanvasImageSource, x: number, y: number, box: { x: number; y: number; w: number; h: number }) => {
      const off = document.createElement("canvas");
      off.width = box.w;
      off.height = box.h;
      const o = off.getContext("2d");
      if (!o) return;
      const sx = x + box.x;
      const sy = y + box.y;
      o.drawImage(from, sx, sy, box.w, box.h, 0, 0, box.w, box.h);
      o.globalCompositeOperation = "multiply";
      o.fillStyle = heroColor;
      o.fillRect(0, 0, box.w, box.h);
      o.globalCompositeOperation = "destination-in";
      o.drawImage(from, sx, sy, box.w, box.h, 0, 0, box.w, box.h);
      heroSprite = off;
    };

    const resetPeep = (peep: Peep) => {
      const dir = Math.random() > 0.5 ? 1 : -1;
      // people further back stand a little higher, which gives the crowd some depth
      const offsetY = stage.height * 0.1 - stage.height * 0.26 * gsap.parseEase("power2.in")(Math.random());
      const startY = stage.height - peep.height + offsetY;
      let startX: number;
      let endX: number;
      if (dir === 1) {
        startX = -peep.width;
        endX = stage.width;
        peep.scaleX = 1;
      } else {
        startX = stage.width + peep.width;
        endX = 0;
        peep.scaleX = -1;
      }
      peep.x = startX;
      peep.y = startY;
      peep.anchorY = startY;
      return { startY, endX };
    };

    const walk = (peep: Peep, { startY, endX }: { startY: number; endX: number }) => {
      const xDuration = 12;
      const stepDuration = 0.34;
      const tl = gsap.timeline();
      tl.timeScale(rand(0.65, 1.2));
      tl.to(peep, { duration: xDuration, x: endX, ease: "none" }, 0);
      // a soft step: a small bob with an eased turn at each end, not a jolt
      tl.to(peep, { duration: stepDuration, repeat: Math.round(xDuration / stepDuration), yoyo: true, y: startY - stage.height * 0.018, ease: "sine.inOut" }, 0);
      return tl;
    };

    const addToCrowd = () => {
      if (disposed || !available.length) return;
      const peep = available.splice((Math.random() * available.length) | 0, 1)[0];
      peep.walk = walk(peep, resetPeep(peep)).eventCallback("onComplete", () => {
        crowd = crowd.filter((p) => p !== peep);
        available.push(peep);
        addToCrowd();
      });
      if (!visible && ready) peep.walk.pause();
      crowd.push(peep);
      crowd.sort((a, b) => a.anchorY - b.anchorY);
      return peep;
    };

    // Pixel ratio set at the last resize: the screen's own, capped at 2 (1.5 on phones and slower computers)
    let dprUsed = 1;
    const render = () => {
      const dpr = dprUsed;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);

      for (const p of crowd) {
        if (!sheet) break;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.scale(p.scaleX, 1);
        ctx.drawImage(sheet, p.rect[0], p.rect[1], p.rect[2], p.rect[3], 0, 0, p.width, p.height);
        ctx.restore();
      }

      // The crowd sinks into the floor: whatever hangs above the bottom fades into the background
      const fade = ctx.createLinearGradient(0, stage.height * 0.42, 0, stage.height);
      fade.addColorStop(0, `rgba(${floorColor},0)`);
      fade.addColorStop(1, `rgba(${floorColor},0.85)`);
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, stage.width, stage.height);

      if (heroSprite) {
        const cx = stage.width / 2;
        // glow on the floor behind the standing person
        ctx.save();
        ctx.translate(cx, stage.height);
        ctx.scale(1, 0.24);
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, heroW * 1.25);
        g.addColorStop(0, "rgba(188,234,62,0.5)");
        g.addColorStop(1, "rgba(188,234,62,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, heroW * 1.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        // a slow breath, so the person feels alive; the feet stay on (and past) the bottom edge
        const breath = reduced ? 1 : 1 + Math.sin(performance.now() / 1300) * 0.006;
        ctx.save();
        ctx.translate(cx - heroW / 2, stage.height + 4);
        ctx.scale(1, breath);
        ctx.drawImage(heroSprite, 0, -heroH, heroW, heroH);
        ctx.restore();
      }
      ctx.restore();
    };

    const resize = () => {
      if (!ready) return;
      const dpr = (dprUsed = Math.min(window.devicePixelRatio || 1, isLite() ? 1.5 : 2));
      stage.width = wrap.clientWidth;
      stage.height = wrap.clientHeight;
      if (!stage.width || !stage.height) return;
      canvas.width = Math.round(stage.width * dpr);
      canvas.height = Math.round(stage.height * dpr);

      // The people scale with the height of the canvas; the standing one is clearly the biggest.
      const walkerH = stage.height * 0.52;
      for (const p of all) {
        const s = walkerH / cell.h;
        p.width = p.rect[2] * s;
        p.height = p.rect[3] * s;
      }
      if (heroSprite) {
        heroH = stage.height * (stage.width < 768 ? 0.95 : 0.86); // fills more of the canvas on phones, where height is tight
        heroW = (heroH / heroSprite.height) * heroSprite.width;
      }
      for (const p of crowd) p.walk?.kill();
      crowd = [];
      // everyone except the standing person; shuffled, then the first `count` walk
      const pool = all.filter((_, i) => i !== heroIndex).sort(() => Math.random() - 0.5);
      available = pool.slice(0, Math.min(count, pool.length));
      while (available.length) addToCrowd()?.walk?.progress(Math.random());
      render();
    };

    const setVisible = (v: boolean) => {
      if (v === visible) return;
      visible = v;
      if (!ready || reduced) return;
      if (v) {
        gsap.ticker.add(render);
        crowd.forEach((p) => p.walk?.resume());
      } else {
        gsap.ticker.remove(render);
        crowd.forEach((p) => p.walk?.pause());
      }
    };

    /** Width and height of a PNG, read from its first bytes, so the sheet can be shrunk while it is unpacked. */
    const pngSize = async (blob: Blob) => {
      const b = new DataView(await blob.slice(0, 24).arrayBuffer());
      return b.byteLength === 24 && b.getUint32(0) === 0x89504e47 ? { w: b.getUint32(16), h: b.getUint32(20) } : null;
    };

    /**
     * The sheet is a big picture (3600 by 2268). Unpacking it on the page held scrolling for a few hundred
     * milliseconds right as the section came near, and it was unpacked up to three times. Now it is unpacked once, in
     * the background (createImageBitmap), already shrunk to the size the walkers are drawn at, with some to spare.
     * The standing person, shown much bigger, is cut from the full size picture. Older browsers get the plain picture.
     */
    const unpack = async () => {
      try {
        const blob = await (await fetch(src)).blob();
        const size = await pngSize(blob);
        if (!size) throw new Error("not a png");
        const dpr = Math.min(window.devicePixelRatio || 1, isLite() ? 1.5 : 2);
        const k = Math.min(1, ((wrap.clientHeight || 210) * 0.52 * dpr * 1.2) / (size.h / rows));
        const fullCell = { w: size.w / cols, h: size.h / rows };
        // whole pixels per cell, so no person bleeds into the next cell when shrunk
        const cw = Math.max(1, Math.round(fullCell.w * k));
        const ch = Math.max(1, Math.round(fullCell.h * k));
        const [walkers, heroCell] = await Promise.all([
          k < 0.95
            ? createImageBitmap(blob, { resizeWidth: cw * cols, resizeHeight: ch * rows, resizeQuality: "high" })
            : createImageBitmap(blob),
          createImageBitmap(blob, Math.round(hero.col * fullCell.w), Math.round(hero.row * fullCell.h), Math.round(fullCell.w), Math.round(fullCell.h)),
        ]);
        return { walkers, w: walkers.width, h: walkers.height, hero: { from: heroCell as CanvasImageSource, x: 0, y: 0, w: heroCell.width, h: heroCell.height } };
      } catch {
        const img = new Image();
        img.src = src;
        await img.decode();
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        return { walkers: img, w, h, hero: { from: img as CanvasImageSource, x: (hero.col * w) / cols, y: (hero.row * h) / rows, w: w / cols, h: h / rows } };
      }
    };

    // The people are measured a few at a time, giving the browser a turn in between, so scrolling never waits on it.
    const prepare = async () => {
      const got = await unpack().catch(() => null);
      if (disposed || !got || !got.w) return;
      sheet = got.walkers;
      cell = { w: got.w / cols, h: got.h / rows };
      const scratch = document.createElement("canvas");
      scratch.width = Math.ceil(Math.max(cell.w, got.hero.w));
      scratch.height = Math.ceil(Math.max(cell.h, got.hero.h));
      const sctx = scratch.getContext("2d", { willReadFrequently: true });
      if (!sctx) return;
      const h = got.hero;
      buildHero(h.from, h.x, h.y, outline(sctx, h.from, h.x, h.y, h.w, h.h));
      if (h.from !== sheet && "close" in h.from) h.from.close();
      for (let i = 0; i < cols * rows; i++) {
        const col = i % cols;
        const row = (i / cols) | 0;
        const b = outline(sctx, sheet, col * cell.w, row * cell.h, cell.w, cell.h);
        all.push({
          rect: [col * cell.w + b.x, row * cell.h + b.y, b.w, b.h],
          width: 0,
          height: 0,
          x: 0,
          y: 0,
          anchorY: 0,
          scaleX: 1,
          walk: null,
        });
        if (i % 8 === 7) {
          await new Promise((r) => setTimeout(r));
          if (disposed) return;
        }
      }
      ready = true;
      resize();
      canvas.style.opacity = "1"; // fades in once the first frame is drawn
      if (reduced) crowd.forEach((p) => p.walk?.pause());
      else if (visible) gsap.ticker.add(render);
      else crowd.forEach((p) => p.walk?.pause());
    };

    // gsap and the sprite sheet (about 380 KB) are only fetched once the section is about to be seen
    const boot = async () => {
      const mod = await import("gsap");
      if (disposed) return;
      gsap = mod.gsap;
      void prepare();
    };
    const bootIo = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        bootIo.disconnect();
        void boot();
      },
      { rootMargin: "700px" },
    );
    bootIo.observe(wrap);

    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(wrap);
    const ro = new ResizeObserver(() => resize());
    ro.observe(wrap);

    return () => {
      disposed = true;
      bootIo.disconnect();
      io.disconnect();
      ro.disconnect();
      gsap?.ticker.remove(render);
      for (const p of all) p.walk?.kill();
      if (sheet && "close" in sheet) sheet.close();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  return (
    <div ref={wrapRef} className={`relative ${className}`} aria-hidden>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000 ease-out"
      />
    </div>
  );
}
