"use client";

import { useEffect, useRef } from "react";
import { crispDpr, frameJob, isLite } from "@/lib/perf";

/**
 * A clean green shade from the bottom of the hero to the top: dark at the bottom, lighter going up, white at the top.
 * A quiet field of small characters runs through it, drawn on the GPU (WebGL) so it stays smooth: every cell of a fine
 * grid picks a character by how deep the shade is there. It rises on load and brightens a little near the cursor.
 * Calm on purpose: no bursts and no flashing. With reduced motion it shows one still frame. Without WebGL the section's
 * own CSS gradient shows instead. Light on purpose too (src/lib/perf.ts): every frame while it rises and while the
 * cursor moves, 30 a second while it only drifts, and a lower pixel cap on phones and slower computers.
 */

const VERTEX = "attribute vec2 point; void main(){ gl_Position = vec4(point, 0.0, 1.0); }";

// One shade of green from bottom to top: #3c6b1c, #8bc43d, #c5e675, #e7f4c8, then white #fefefe.
// The characters are a slightly lighter tint of the shade behind them.
const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform vec2 mouse;
uniform float clock;
uniform float cell;
uniform float light;
uniform float rise;
uniform sampler2D ramp;
const float floorCut = 0.135;
const float GLYPHS = 12.0;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

void main() {
  vec2 grid = floor(gl_FragCoord.xy / cell);
  vec2 local = fract(gl_FragCoord.xy / cell);
  vec2 uv = (grid + 0.5) * cell / size;
  float aspect = size.x / size.y;

  // Height above the part the next section covers (121px of the 900px hero)
  float h = clamp((uv.y - floorCut) / (1.0 - floorCut), 0.0, 1.0);

  // One clean shade from the bottom to the top: 1 at the bottom, 0 at the top. On load it rises from the bottom,
  // then it only breathes very slowly.
  float lift = rise * (1.0 + 0.015 * sin(clock * 0.25 + uv.x * 2.0));
  float d = clamp(1.0 - h / max(lift, 0.001), 0.0, 1.0);

  // A quiet texture: the characters thin out toward the top
  float density = d * (0.85 + 0.08 * sin(grid.x * 0.33 + clock * 0.5) + 0.07 * (hash(grid + floor(clock * 1.2)) - 0.5));

  // The cursor lights the field near it
  float dist = length((uv - mouse) * vec2(aspect, 1.0));
  density += exp(-dist * 4.2) * light * 0.4 * smoothstep(0.0, 0.2, d + 0.04);
  density = clamp(density, 0.0, 1.0);

  float glyph = floor(density * (GLYPHS - 0.001));
  float ink = texture2D(ramp, vec2((glyph + local.x) / GLYPHS, local.y)).r;

  // Dark green at the bottom, then medium, then light, then a pale green that ends in white at the top
  vec3 white = vec3(0.996, 0.996, 0.996);
  vec3 pale = vec3(0.906, 0.957, 0.784);
  vec3 soft = vec3(0.773, 0.902, 0.459);
  vec3 mid = vec3(0.545, 0.769, 0.239);
  vec3 dark = vec3(0.235, 0.42, 0.11);
  vec3 base = mix(white, pale, smoothstep(0.0, 0.32, d));
  base = mix(base, soft, smoothstep(0.26, 0.56, d));
  base = mix(base, mid, smoothstep(0.45, 0.78, d));
  // The darkest green only in the last strip, under the row of logos, so the black logos stay easy to read
  base = mix(base, dark, smoothstep(0.9, 1.0, d));
  // The characters are a slightly lighter shade of the same green, so the texture stays quiet
  vec3 tint = mix(base, vec3(1.0), 0.22);
  gl_FragColor = vec4(mix(base, tint, ink * smoothstep(0.05, 0.3, density)), 1.0);
}`;

export default function CharHorizon({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, stencil: false });
    if (!gl) {
      canvas.style.display = "none";
      return;
    }

    const compile = (type: number, code: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, code);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "shader");
      return shader;
    };
    let program: WebGLProgram;
    try {
      program = gl.createProgram()!;
      gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
      gl.linkProgram(program);
      gl.useProgram(program);
    } catch {
      canvas.style.display = "none";
      return;
    }

    // Two triangles that cover the canvas
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const point = gl.getAttribLocation(program, "point");
    gl.enableVertexAttribArray(point);
    gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);
    const u = (name: string) => gl.getUniformLocation(program, name);
    const uniforms = { size: u("size"), mouse: u("mouse"), clock: u("clock"), cell: u("cell"), light: u("light"), rise: u("rise"), ramp: u("ramp") };

    // The characters, from empty to dense, drawn once into a strip the shader reads from
    const chars = " .·:;=+*o#%@";
    const sheet = document.createElement("canvas");
    sheet.width = chars.length * 32;
    sheet.height = 32;
    const ctx = sheet.getContext("2d")!;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, sheet.width, sheet.height);
    ctx.fillStyle = "#fff";
    ctx.font = "26px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    [...chars].forEach((c, i) => ctx.fillText(c, i * 32 + 16, 17));
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(uniforms.ramp, 0);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let elapsed = still ? 6 : 0;
    let last = performance.now();
    let raf = 0;
    let visible = true;
    let x = 0.5;
    let y = 0.25;
    let tx = 0.5;
    let ty = 0.25;
    let strength = 0;
    let target = 0;
    let lastMove = -1e9;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = crispDpr(1.5, 1.25);
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uniforms.size, canvas.width, canvas.height);
      // About 9px cells on the 1920 canvas, never smaller than 7 screen pixels so phones still read as characters
      const cell = r.width >= 1024 ? Math.max(7, (9 * r.width) / 1920) : 8;
      gl.uniform1f(uniforms.cell, cell * dpr);
    };
    // A resize clears the canvas. With motion off nothing else would draw it again, so the still frame is redrawn
    const observer = new ResizeObserver(() => {
      resize();
      if (still) requestAnimationFrame((t) => drawRef(t));
    });
    observer.observe(canvas);
    resize();

    let drawRef: (now: number) => void = () => {};
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = 1 - (e.clientY - r.top) / r.height;
      target = e.pointerType === "mouse" ? 1.6 : 0;
      lastMove = performance.now();
      job.wake();
    };
    const leave = () => {
      target = 0;
    };

    const draw = (now: number) => {
      // (kept in drawRef so the resize handler above can call it)
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!still) elapsed += dt;
      // The same easing at any frame rate
      const k = 1 - Math.pow(0.9, dt * 60);
      x += (tx - x) * k;
      y += (ty - y) * k;
      strength += (target - strength) * (1 - Math.pow(0.95, dt * 60));
      const rise = still ? 1 : 1 - Math.pow(1 - Math.min(elapsed / 2.4, 1), 3);
      gl.uniform1f(uniforms.clock, elapsed);
      gl.uniform2f(uniforms.mouse, x, y);
      gl.uniform1f(uniforms.light, still ? 0 : strength);
      gl.uniform1f(uniforms.rise, rise);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
    drawRef = draw;

    // On the site's shared clock (src/lib/perf.ts), so the page is not woken on every screen refresh
    const job = frameJob(draw, () => {
      const busy = performance.now() - lastMove < 1500 || elapsed < 2.6;
      return isLite() ? (busy ? 30 : 24) : busy ? 60 : 30;
    });

    // Only animate while the hero is on screen
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (still) return;
      if (!visible) job.stop();
      else if (!job.running) {
        last = performance.now();
        job.start();
      }
    });
    io.observe(canvas);

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    if (still) raf = requestAnimationFrame(draw);
    else job.start();

    return () => {
      cancelAnimationFrame(raf);
      job.stop();
      observer.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
