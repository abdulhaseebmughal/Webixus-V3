"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

/**
 * The Webixus mark as a real 3D model (public/models/webixus-mark.glb) in brushed green metal,
 straight on the page background. It turns slowly all the time, leans towards the cursor, and can be
 * dragged to spin (it keeps its momentum, then settles back into the slow turn).
 * three.js is loaded only when the panel is about to scroll into view.
 */
const MODEL = "/models/webixus-mark.glb";
const TURN_SPEED = 0.33; // radians per second for the slow 360° turn (a full turn in about 19 s)
const BASE_Z = 4.15; // camera distance: smaller is closer
const MAX_TILT = 0.32; // radians the mark leans towards the cursor

export default function Mark3D({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const turn = useRef<(dx: number, dy: number) => void>(() => {});
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let started = false;
    let cleanup = () => {};
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const start = async () => {
      if (started) return;
      started = true;
      try {
        const [THREE, { GLTFLoader }, { RoomEnvironment }] = await Promise.all([
          import("three"),
          import("three/examples/jsm/loaders/GLTFLoader.js"),
          import("three/examples/jsm/environments/RoomEnvironment.js"),
        ]);
        if (disposed) return;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 0.9;
        const canvas = renderer.domElement;
        canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab";
        host.appendChild(canvas);

        const scene = new THREE.Scene();
        const pmrem = new THREE.PMREMGenerator(renderer);
        const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
        scene.environment = envTexture;
        scene.add(new THREE.AmbientLight(0xffffff, 0.15));
        const key = new THREE.DirectionalLight(0xeaffb8, 1.1);
        key.position.set(2.5, 3, 4);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0x9be04a, 1.6);
        rim.position.set(-3, -1.5, -2.5);
        scene.add(rim);

        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
        camera.position.set(0, 0, BASE_Z);

        const pivot = new THREE.Group(); // gets the turning, leaning and floating
        scene.add(pivot);

        const gltf = await new GLTFLoader().loadAsync(MODEL);
        if (disposed) {
          renderer.dispose();
          return;
        }
        gltf.scene.traverse((o) => {
          const m = o as import("three").Mesh;
          if (m.isMesh) (m.material as import("three").MeshStandardMaterial).envMapIntensity = 0.8;
        });
        pivot.add(gltf.scene);

        // State
        let yaw = -0.5;
        let pitch = 0.12;
        let vyaw = 0;
        let vpitch = 0;
        let dragging = false;
        let lastX = 0;
        let lastY = 0;
        let hoverX = 0;
        let hoverY = 0;
        let tiltX = 0;
        let tiltY = 0;
        let auto = reduced ? 0 : 1; // blends back to 1 after a drag
        let visible = true;
        let raf = 0;
        let last = 0;

        const size = () => {
          const w = host.clientWidth || 1;
          const h = host.clientHeight || 1;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          // keep the whole mark in view on wide and narrow panels alike
          camera.position.z = camera.aspect < 0.85 ? BASE_Z / Math.min(1, camera.aspect / 0.8 + 0.12) : BASE_Z;
          camera.updateProjectionMatrix();
        };
        size();
        const ro = new ResizeObserver(size);
        ro.observe(host);

        const frame = (now: number) => {
          raf = 0;
          const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
          last = now;

          if (!dragging) {
            yaw += vyaw;
            pitch += vpitch;
            vyaw *= 0.94;
            vpitch *= 0.94;
            if (Math.abs(vyaw) < 0.0004) vyaw = 0;
            if (Math.abs(vpitch) < 0.0004) vpitch = 0;
            // pitch eases back to a gentle resting angle
            pitch += (0.12 - pitch) * 0.04;
            const settled = vyaw === 0 && vpitch === 0;
            auto += ((settled && !reduced ? 1 : 0) - auto) * 0.03;
            yaw += TURN_SPEED * dt * auto;
          }
          // lean towards the cursor, smoothly
          tiltX += (hoverX - tiltX) * 0.08;
          tiltY += (hoverY - tiltY) * 0.08;
          pivot.rotation.set(pitch + tiltY * MAX_TILT, yaw + tiltX * MAX_TILT * 1.4, 0);
          pivot.position.y = reduced ? 0 : Math.sin(now / 1400) * 0.05;
          renderer.render(scene, camera);
          if (visible) raf = requestAnimationFrame(frame);
        };
        const kick = () => {
          if (!raf && visible) {
            last = 0;
            raf = requestAnimationFrame(frame);
          }
        };

        const io = new IntersectionObserver(
          ([e]) => {
            visible = e.isIntersecting;
            if (visible) kick();
          },
          { rootMargin: "100px" },
        );
        io.observe(host);

        // Pointer: drag to spin, hover to lean
        const down = (e: PointerEvent) => {
          dragging = true;
          lastX = e.clientX;
          lastY = e.clientY;
          vyaw = 0;
          vpitch = 0;
          canvas.setPointerCapture(e.pointerId);
          canvas.style.cursor = "grabbing";
        };
        const move = (e: PointerEvent) => {
          const r = host.getBoundingClientRect();
          hoverX = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
          hoverY = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
          if (!dragging) return;
          const dx = (e.clientX - lastX) * 0.012;
          const dy = (e.clientY - lastY) * 0.008;
          lastX = e.clientX;
          lastY = e.clientY;
          yaw += dx;
          pitch = Math.max(-0.8, Math.min(0.8, pitch + dy));
          vyaw = dx;
          vpitch = dy;
        };
        const up = (e: PointerEvent) => {
          dragging = false;
          canvas.style.cursor = "grab";
          if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
        };
        const leave = () => {
          hoverX = 0;
          hoverY = 0;
        };
        canvas.addEventListener("pointerdown", down);
        canvas.addEventListener("pointermove", move);
        canvas.addEventListener("pointerup", up);
        canvas.addEventListener("pointercancel", up);
        canvas.addEventListener("pointerleave", leave);

        turn.current = (dx, dy) => {
          vyaw += dx;
          vpitch += dy;
          kick();
        };
        kick();

        cleanup = () => {
          cancelAnimationFrame(raf);
          io.disconnect();
          ro.disconnect();
          canvas.removeEventListener("pointerdown", down);
          canvas.removeEventListener("pointermove", move);
          canvas.removeEventListener("pointerup", up);
          canvas.removeEventListener("pointercancel", up);
          canvas.removeEventListener("pointerleave", leave);
          gltf.scene.traverse((o) => {
            const m = o as import("three").Mesh;
            if (m.isMesh) {
              m.geometry.dispose();
              (m.material as import("three").Material).dispose();
            }
          });
          envTexture.dispose();
          pmrem.dispose();
          renderer.dispose();
          canvas.remove();
        };
      } catch {
        if (!disposed) setFailed(true);
      }
    };

    // Load three.js only when the panel is near the screen
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          void start();
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(host);

    return () => {
      disposed = true;
      io.disconnect();
      cleanup();
    };
  }, []);

  const onKeyDown = (e: KeyboardEvent) => {
    const k = e.key;
    if (k === "ArrowLeft") turn.current(-0.08, 0);
    else if (k === "ArrowRight") turn.current(0.08, 0);
    else if (k === "ArrowUp") turn.current(0, -0.05);
    else if (k === "ArrowDown") turn.current(0, 0.05);
    else return;
    e.preventDefault();
  };

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label="Webixus logo as a 3D model. Drag to turn it."
      tabIndex={0}
      onKeyDown={onKeyDown}
      className={`relative rounded-[28px] outline-none focus-visible:ring-2 focus-visible:ring-lime/60 ${className}`}
    >
      {/* soft shadow on the page under the mark, so it sits there rather than floats */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[3%] left-1/2 h-[7%] w-[46%] -translate-x-1/2 rounded-[50%] bg-black/20 blur-[14px]"
      />
      {failed && (
        // No WebGL: show the flat mark instead
        <svg viewBox="200 -10 240 400" className="absolute inset-0 m-auto h-[70%] w-auto" aria-hidden="true">
          <g fill="#8bc43d">
            <path d="M293.7 302.5 276.1 377.8H340.8L427.9 0H380.2L310.6 302.5Z" />
            <path d="M256.2 0H317.9L272.3 194.8H210.6Z" />
            <path d="M258.7 210.8 241.2 286.1H305.8L372.9 0H325.2L275.7 210.8Z" />
          </g>
        </svg>
      )}
    </div>
  );
}
