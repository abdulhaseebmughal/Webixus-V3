"use client";

import * as React from "react";
import type * as THREE from "three";
import { crispDpr, frameJob, isLite } from "@/lib/perf";
import { buildInBackground } from "@/lib/webgl";

/*
 * A single fuzzy creature: instanced-fur WebGL toy. Adapted from the Fuzzy Critter footer.
 * It looks after the cursor, blinks, breathes, ruffles when brushed, hops when clicked and
 * makes its neighbours glance over. Three.js is only fetched once the creature is near the viewport.
 *
 * Kept light (src/lib/perf.ts): a capped pixel ratio, 24 frames a second while it only sways (60 while it looks at
 * the cursor or hops), fewer strands on phones and slower computers, and shaders compiled in the background so a
 * creature coming into view never stalls the scroll.
 */

/** funnel, pin, bubble, bars and play are the five service toys' own shapes (src/data/service-toys.ts) */
export type CritterShape = "cloud" | "flower" | "cube" | "triangle" | "bean" | "puff" | "ball" | "egg" | "heart" | "funnel" | "pin" | "bubble" | "bars" | "play";
export type CritterEyes = "pills" | "short" | "dashes" | "big";

type Lib = {
  T: typeof THREE;
  RoundedBoxGeometry: (typeof import("three/examples/jsm/geometries/RoundedBoxGeometry.js"))["RoundedBoxGeometry"];
  MeshSurfaceSampler: (typeof import("three/examples/jsm/math/MeshSurfaceSampler.js"))["MeshSurfaceSampler"];
  mergeVertices: (typeof import("three/examples/jsm/utils/BufferGeometryUtils.js"))["mergeVertices"];
};

const FUR_VERT =
  "attribute vec3 aRoot;attribute vec3 aNrm;attribute vec4 aHair;" +
  "uniform float uTime,uWind,uJolt,uStroke;uniform vec3 uHand;" +
  "varying float vS;varying float vTint;varying vec3 vN;" +
  "void main(){" +
  "float s=position.y;float s2=s*s;vec3 n=normalize(aNrm);" +
  "vec3 ref=abs(n.y)<0.9?vec3(0.,1.,0.):vec3(1.,0.,0.);" +
  "vec3 u=normalize(cross(n,ref));vec3 v=cross(n,u);" +
  "float cs=cos(aHair.x),sn=sin(aHair.x);vec3 side=u*cs+v*sn;vec3 lean=v*cs-u*sn;" +
  "float len=aHair.y;" +
  "vec3 p=aRoot+side*position.x+n*s*len+lean*aHair.z*s2*len;" +
  "float sway=0.7*sin(uTime*1.1+dot(aRoot,vec3(1.6,1.2,1.4)))+0.3*sin(uTime*1.7+dot(aRoot,vec3(-2.,2.5,.6)));" +
  "vec3 wd=normalize(vec3(1.,0.,.45));wd-=n*dot(wd,n);" +
  "p+=wd*(sway*uWind*s2*len*.55);" +
  "p+=side*(sin(uTime*32.+aHair.w*40.)*uJolt*s2*len*.45);" +
  "vec3 off=aRoot-uHand;float f=uStroke*smoothstep(.42,0.,length(off));" +
  "vec3 tang=off-n*dot(off,n);tang=length(tang)>1e-4?normalize(tang):side;" +
  "p+=tang*(f*s2*len*1.5)-n*(f*s*len*.35);" +
  "vS=s;vTint=aHair.w;vN=normalize(mat3(modelMatrix)*n);" +
  "gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}";

const FUR_FRAG =
  "uniform vec3 uRoot,uMid,uTip,uSun;varying float vS;varying float vTint;varying vec3 vN;" +
  "void main(){" +
  "vec3 c=mix(uRoot,uMid,smoothstep(0.,.45,vS));c=mix(c,uTip,smoothstep(.5,1.,vS));" +
  "c*=.94+vTint*.12;" +
  "float lit=max(dot(normalize(vN),normalize(uSun)),0.)*.32+.8;" +
  "c*=lit*mix(.86,1.,smoothstep(0.,.5,vS));" +
  "gl_FragColor=vec4(c,1.);}";

/** [radius, length, tilt (rad), half spacing] of the two white eye pills */
const EYES: Record<CritterEyes, [number, number, number, number]> = {
  pills: [0.055, 0.11, 0, 0.13],
  short: [0.04, 0.06, 0, 0.1],
  dashes: [0.038, 0.13, 1.2, 0.15],
  big: [0.068, 0.11, 0, 0.115],
};
const EYE_LINE: Record<CritterShape, number> = { cloud: 0.05, flower: 0.05, cube: 0.05, triangle: -0.16, bean: 0.02, puff: -0.03, ball: 0.03, egg: 0.04, heart: 0.07, funnel: 0.22, pin: 0.16, bubble: 0.1, bars: -0.07, play: 0 };

const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

function darker(L: Lib, hex: string, k: number) {
  const s = { r: 0, g: 0, b: 0 };
  new L.T.Color(hex).getRGB(s, L.T.SRGBColorSpace);
  return new L.T.Color().setRGB(s.r * (1 - k), s.g * (1 - k), s.b * (1 - k), L.T.SRGBColorSpace);
}

function smooth(L: Lib, g: THREE.BufferGeometry) {
  g.deleteAttribute("normal");
  g.deleteAttribute("uv");
  const m = L.mergeVertices(g, 1e-3);
  m.computeVertexNormals();
  g.dispose();
  return m;
}

function puffUp(L: Lib, outline: THREE.Shape) {
  const g = new L.T.ExtrudeGeometry(outline, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.1, bevelSegments: 6, curveSegments: 24 });
  g.center();
  return smooth(L, g);
}

function polar(L: Lib, radius: (t: number) => number, steps = 180) {
  const s = new L.T.Shape();
  for (let k = 0; k <= steps; k++) {
    const t = (k / steps) * Math.PI * 2;
    const r = radius(t);
    const x = Math.cos(t + Math.PI / 2) * r, y = Math.sin(t + Math.PI / 2) * r;
    if (k) s.lineTo(x, y);
    else s.moveTo(x, y);
  }
  return s;
}

function bodyGeometry(L: Lib, shape: CritterShape): THREE.BufferGeometry {
  if (shape === "cube") return new L.RoundedBoxGeometry(1, 1, 1, 8, 0.24);
  if (shape === "ball") return smooth(L, new L.T.SphereGeometry(0.5, 56, 40));
  if (shape === "egg") {
    // Slightly narrower toward the top, like an egg standing on its wide end
    const s = new L.T.Shape();
    for (let k = 0; k <= 160; k++) {
      const t = (k / 160) * Math.PI * 2;
      const x = 0.42 * Math.cos(t) * (1 - 0.14 * Math.sin(t)), y = 0.56 * Math.sin(t);
      if (k) s.lineTo(x, y);
      else s.moveTo(x, y);
    }
    return puffUp(L, s);
  }
  if (shape === "heart") {
    const s = new L.T.Shape();
    for (let k = 0; k <= 200; k++) {
      const t = (k / 200) * Math.PI * 2;
      const x = (16 * Math.pow(Math.sin(t), 3)) / 33, y = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 33 + 0.04;
      if (k) s.lineTo(x, y);
      else s.moveTo(x, y);
    }
    return puffUp(L, s);
  }
  if (shape === "cloud") return puffUp(L, polar(L, (t) => 0.5 + 0.055 * Math.cos(5 * t + 0.6) + 0.03 * Math.cos(3 * t + 1.4)));
  if (shape === "flower") return puffUp(L, polar(L, (t) => 0.47 + 0.15 * Math.cos(5 * t)));
  if (shape === "puff") {
    const s = new L.T.Shape();
    for (let k = 0; k <= 200; k++) {
      const t = (k / 200) * Math.PI * 2;
      const top = Math.min(1, Math.max(0, Math.sin(t) * 1.6));
      const r = 0.46 + 0.08 * Math.cos(6 * t + Math.PI) * top;
      const x = Math.cos(t) * r * 1.32, y = Math.sin(t) * r * 0.82;
      if (k) s.lineTo(x, y);
      else s.moveTo(x, y);
    }
    return puffUp(L, s);
  }
  if (shape === "bean") {
    const s = new L.T.Shape(), half = 0.64, rad = 0.36;
    s.moveTo(-half + rad, -rad);
    s.lineTo(half - rad, -rad * 0.92);
    s.absarc(half - rad, 0, rad * 0.97, -Math.PI / 2, Math.PI / 2, false);
    s.lineTo(-half + rad, rad);
    s.absarc(-half + rad, 0, rad, Math.PI / 2, (Math.PI * 3) / 2, false);
    return puffUp(L, s);
  }
  // Growth bars (The Growth Blueprint): three bars on one line, each taller than the last. Thin bevel and real gaps
  // so they stay three bars under the fur; the face sits on the middle bar
  if (shape === "bars") {
    const w = 0.32, gap = 0.36, bottom = -0.6, tops = [-0.12, 0.22, 0.6];
    const bars = tops.map((top, i) => {
      const x0 = -1.5 * w - gap + i * (w + gap), x1 = x0 + w;
      return roundedPolygon(L, [[x0, bottom], [x1, bottom], [x1, top], [x0, top]], 0.1);
    });
    const g = new L.T.ExtrudeGeometry(bars, { depth: 0.14, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.05, bevelSegments: 5, curveSegments: 12 });
    g.center();
    return smooth(L, g);
  }
  // A funnel (Found · Trusted · Booked): people who find you go in at the wide top, booked calls come out below
  if (shape === "funnel")
    return puffUp(L, roundedPolygon(L, [[-0.12, -0.62], [0.12, -0.62], [0.12, -0.16], [0.62, 0.42], [0.62, 0.62], [-0.62, 0.62], [-0.62, 0.42], [-0.12, -0.16]], 0.08));
  // A map pin (Found Everywhere): a round head with a soft point at the bottom
  if (shape === "pin") {
    const cy = 0.12, R = 0.46, tip = -0.72, beta = Math.acos(R / (cy - tip)), a0 = -Math.PI / 2 + beta;
    const ux = Math.cos(a0) * R, uy = cy + Math.sin(a0) * R; // right tangent point
    const len = Math.hypot(ux, uy - tip), c = 0.09;
    const ax = (ux / len) * c, ay = tip + ((uy - tip) / len) * c;
    const s = new L.T.Shape();
    s.moveTo(ax, ay);
    s.lineTo(ux, uy);
    s.absarc(0, cy, R, a0, Math.PI - a0, false);
    s.lineTo(-ax, ay);
    s.quadraticCurveTo(0, tip, ax, ay);
    return puffUp(L, s);
  }
  // A speech bubble (Booked in Your Voice): a soft rounded box with a little tail at the bottom left
  if (shape === "bubble") {
    const a = 0.62, b = 0.44, cy = 0.1, e = 2 / 3, steps = 180;
    const P = (t: number): [number, number] => [a * Math.sign(Math.cos(t)) * Math.abs(Math.cos(t)) ** e, cy + b * Math.sign(Math.sin(t)) * Math.abs(Math.sin(t)) ** e];
    const t1 = Math.PI + 0.95, t2 = Math.PI + 1.35, s = new L.T.Shape();
    let tail = false;
    for (let k = 0; k <= steps; k++) {
      const t = (k / steps) * Math.PI * 2;
      if (t > t1 && t < t2) continue;
      if (t >= t2 && !tail) {
        const p1 = P(t1), p2 = P(t2);
        s.lineTo(p1[0], p1[1]);
        s.quadraticCurveTo(-0.42, -0.68, p2[0], p2[1]);
        tail = true;
      }
      const [x, y] = P(t);
      if (k) s.lineTo(x, y);
      else s.moveTo(x, y);
    }
    return puffUp(L, s);
  }
  // A play button pointing right (AI Website Tour), moved so its face sits in the middle
  if (shape === "play") {
    const g = puffUp(L, roundedPolygon(L, [[-0.46, 0.6], [-0.46, -0.6], [0.62, 0]], 0.22));
    g.translate(0.15, 0, 0);
    return g;
  }
  return puffUp(L, roundedPolygon(L, [[0, 0.6], [-0.66, -0.46], [0.66, -0.46]], 0.16));
}

/** A polygon (counter clockwise) with each corner rounded off `cut` along its edges */
function roundedPolygon(L: Lib, pts: number[][], cut: number) {
  const s = new L.T.Shape(), n = pts.length;
  pts.forEach((p, k) => {
    const prev = pts[(k + n - 1) % n], next = pts[(k + 1) % n];
    const lp = Math.hypot(prev[0] - p[0], prev[1] - p[1]), ln = Math.hypot(next[0] - p[0], next[1] - p[1]);
    const a = [p[0] + ((prev[0] - p[0]) * cut) / lp, p[1] + ((prev[1] - p[1]) * cut) / lp];
    const b = [p[0] + ((next[0] - p[0]) * cut) / ln, p[1] + ((next[1] - p[1]) * cut) / ln];
    if (k) s.lineTo(a[0], a[1]);
    else s.moveTo(a[0], a[1]);
    s.quadraticCurveTo(p[0], p[1], b[0], b[1]);
  });
  s.closePath();
  return s;
}

function strandCard() {
  const segs = 5, pos: number[] = [], idx: number[] = [];
  for (let k = 0; k <= segs; k++) {
    const t = k / segs, half = 0.019 * Math.pow(1 - t, 0.85) + 0.0008;
    pos.push(-half, t, 0, half, t, 0);
  }
  for (let k = 0; k < segs; k++) {
    const a = k * 2;
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  return { pos, idx };
}

let nextId = 1;

/** Handle for a parent that moves the creature around (see CardCritter) */
export type CritterApi = { hop: (strength?: number) => void; thud: (strength: number) => void; nudge: (vx: number) => void };

export type FuzzyCritterProps = {
  shape: CritterShape;
  /** [root, tip] fur colours */
  colors: [string, string];
  eyes: CritterEyes;
  /** Colour of the eyes (white by default) */
  eyeColor?: string;
  /** How far the eyes and head turn toward what it looks at (1 is subtle; big creatures want more) */
  gaze?: number;
  /** Fur length multiplier (1 is the default short pile) */
  fur?: number;
  /** Number of fur strands; by default it follows the size */
  strands?: number;
  /** Width of the creature's box in px; the box is 1.3x taller to leave room to hop */
  size?: number;
  /** Per-shape size tweak */
  scale?: number;
  /** Positioning classes, e.g. "hidden lg:block lg:left-[100px] lg:top-[200px]" */
  className?: string;
  style?: React.CSSProperties;
  label?: string;
  seed?: number;
  api?: React.MutableRefObject<CritterApi | null>;
  /** Lets a parent start a drag from the creature's body */
  onBodyPointerDown?: (e: React.PointerEvent<HTMLButtonElement>) => void;
  /** Set by the parent after a drag so the click that follows it doesn't also make the creature hop */
  suppressClickRef?: React.MutableRefObject<boolean>;
  /** Called after the creature hops from a click or keypress */
  onActivate?: () => void;
  /**
   * Only a picture: no button of its own, so it can sit inside a link (the Services menu). It still looks after the
   * cursor, blinks and hops now and then; a parent can make it hop through `api`.
   */
  decorative?: boolean;
};

export default function FuzzyCritter({ shape, colors, eyes, eyeColor = "#ffffff", fur: furLen = 1, gaze = 1, strands: strandsProp, size = 180, scale = 1, className = "", label = "Fuzzy mascot. Press to make it hop.", style: boxStyle, seed = 0, api, onBodyPointerDown, suppressClickRef, onActivate, decorative = false }: FuzzyCritterProps) {
  const boxRef = React.useRef<HTMLDivElement>(null);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const hopRef = React.useRef<() => void>(() => {});
  const [ready, setReady] = React.useState(false);
  const [still, setStill] = React.useState(false);
  const H = Math.round(size * 1.3);
  const unitPx = (size / 1.7) * scale;
  const floorPx = size * 0.1;
  const bodyR = unitPx * 0.66;
  const rootCol = colors[0], tipCol = colors[1];

  React.useEffect(() => {
    const box = boxRef.current, stage = stageRef.current;
    if (!box || !stage) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduced);
    let disposed = false;
    let teardown: (() => void) | null = null;

    const build = (L: Lib) => {
      const { T } = L;
      let gl: THREE.WebGLRenderer;
      try {
        gl = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        return () => {};
      }
      const S = size, id = nextId++;
      const unit = unitPx, floor = floorPx, r = bodyR, baseY = floor + r;
      gl.setPixelRatio(crispDpr(1.5, 1.25));
      // Each shader's build report is fetched from the graphics process, a wait that shows on a busy page: only in development
      gl.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
      buildInBackground(gl.getContext());
      gl.setClearColor(0x000000, 0);
      gl.setSize(S, H, false);
      gl.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;max-width:none";
      stage.appendChild(gl.domElement);
      const scene = new T.Scene();
      const cam = new T.OrthographicCamera(0, S, H, 0, -2000, 2000);
      cam.position.z = 1000;

      const clock = { value: 0 };
      const windU = { value: reduced ? 0 : 0.8 };
      const sun = { value: new T.Vector3(0.4, 1, 0.8) };
      const blob = (() => {
        const c = document.createElement("canvas");
        c.width = c.height = 64;
        const x = c.getContext("2d");
        if (x) {
          const g = x.createRadialGradient(32, 32, 2, 32, 32, 32);
          g.addColorStop(0, "rgba(20,20,30,0.30)");
          g.addColorStop(0.5, "rgba(20,20,30,0.12)");
          g.addColorStop(1, "rgba(20,20,30,0)");
          x.fillStyle = g;
          x.fillRect(0, 0, 64, 64);
        }
        return new T.CanvasTexture(c);
      })();
      const card = strandCard();
      const white = new T.MeshBasicMaterial({ color: new T.Color(eyeColor) });
      const strands = Math.round((strandsProp ?? Math.min(9000, Math.max(5000, size * 42))) * (isLite() ? 0.65 : window.innerWidth < 768 ? 0.7 : 1));

      const geo = bodyGeometry(L, shape);
      geo.computeBoundingBox();
      const front = geo.boundingBox ? geo.boundingBox.max.z : 0.3;
      // Growth bars turn less, so the three bars never slide in front of each other
      const turn = shape === "bars" ? 0.35 : 1;
      const yaw = (-0.22 + hash(seed * 3.3 + 1) * 0.3) * turn;
      const core = new T.Mesh(geo, new T.MeshBasicMaterial({ color: new T.Color(rootCol) }));
      const [er, el, tilt, gap] = EYES[eyes];
      const eyeY = EYE_LINE[shape];
      const clear = er + el / 2 + 0.09;

      const sampler = new L.MeshSurfaceSampler(core).build();
      const roots = new Float32Array(strands * 3), nrms = new Float32Array(strands * 3), hair = new Float32Array(strands * 4);
      const p = new T.Vector3(), n = new T.Vector3();
      for (let s = 0; s < strands; s++) {
        const sd = s * 7.13 + seed * 97;
        sampler.sample(p, n);
        n.normalize();
        let len = 0.15 * furLen * (0.86 + hash(sd + 3.1) * 0.28);
        if (n.z > 0.4 && p.z > front - 0.2) {
          const d = Math.min(Math.hypot(p.x - gap, p.y - eyeY), Math.hypot(p.x + gap, p.y - eyeY));
          if (d < clear) len *= 0.08 + 0.92 * (d / clear) ** 2;
        }
        const bend = n.z > 0.55 ? (0.42 + hash(sd + 7.9) * 0.36) * Math.min(1, len / 0.12) : (hash(sd + 7.9) - 0.5) * 0.38;
        roots.set([p.x, p.y, p.z], s * 3);
        nrms.set([n.x, n.y, n.z], s * 3);
        hair.set([hash(sd + 5.3) * Math.PI * 2, len, bend, hash(sd + 9.2)], s * 4);
      }
      const fg = new T.InstancedBufferGeometry();
      fg.setAttribute("position", new T.Float32BufferAttribute(card.pos, 3));
      fg.setIndex(card.idx);
      fg.setAttribute("aRoot", new T.InstancedBufferAttribute(roots, 3));
      fg.setAttribute("aNrm", new T.InstancedBufferAttribute(nrms, 3));
      fg.setAttribute("aHair", new T.InstancedBufferAttribute(hair, 4));
      fg.instanceCount = strands;
      const u = { uJolt: { value: 0 }, uStroke: { value: 0 }, uHand: { value: new T.Vector3(9, 9, 9) } };
      const disp = (c: THREE.Color) => c.clone().convertLinearToSRGB();
      const fur = new T.Mesh(
        fg,
        new T.ShaderMaterial({
          vertexShader: FUR_VERT,
          fragmentShader: FUR_FRAG,
          side: T.DoubleSide,
          uniforms: {
            uTime: clock,
            uWind: windU,
            uSun: sun,
            uRoot: { value: disp(darker(L, rootCol, 0.2)) },
            uMid: { value: disp(new T.Color(rootCol)) },
            uTip: { value: disp(new T.Color(tipCol)) },
            ...u,
          },
        }),
      );
      fur.frustumCulled = false;

      const face = new T.Group();
      face.position.set(0, eyeY, front + 0.13);
      const pill = new T.CapsuleGeometry(er, el, 6, 16);
      const lids: THREE.Group[] = [], pupils: THREE.Mesh[] = [];
      for (const side of [-1, 1]) {
        const lid = new T.Group();
        lid.position.x = side * gap;
        const m = new T.Mesh(pill, white);
        m.rotation.z = -tilt;
        m.scale.z = 0.45;
        lid.add(m);
        face.add(lid);
        lids.push(lid);
        pupils.push(m);
      }
      const inner = new T.Group();
      inner.add(core, fur, face);
      inner.rotation.set(0.16, yaw, 0);
      const outer = new T.Group();
      outer.add(inner);
      outer.scale.setScalar(unit);
      scene.add(outer);
      const shadow = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: blob, transparent: true, depthWrite: false }));
      shadow.position.set(S / 2, floor - 1, -900);
      scene.add(shadow);

      // ---- state ----
      const hop = { y: 0, v: 0 };
      let wobA = 0, wobV = 0, spin = 0, spinV = 0, sq = 0, sqV = 0;
      let jx = 0, jy = 0, jvx = 0, jvy = 0;
      let blinkAt = 1 + hash(seed * 5.5 + 2) * 4, blink = -1;
      let gx = 0, gy = 0;
      let ptr = { x: 0, y: 0, seen: false }, lastMove = 0, hvx = 0, hvy = 0;
      let glance: { x: number; y: number; until: number } | null = null;
      let wander = { x: 0, y: 0, until: 0 };
      let stroking = 0, nextHop = 5 + hash(seed + 4) * 5;
      let rect = box.getBoundingClientRect();
      const syncRect = () => { rect = box.getBoundingClientRect(); };
      const handLocal = new T.Vector3();

      const doHop = (strength = 1) => {
        if (reduced || hop.y > 2) return;
        hop.v = 6.2 * unit * strength;
        spinV += (Math.random() < 0.5 ? -1 : 1) * (3 + Math.random() * 3);
        wobV += (Math.random() - 0.5) * 6;
        job.wake();
      };
      hopRef.current = () => {
        doHop();
        syncRect();
        window.dispatchEvent(new CustomEvent("webixus-critter", { detail: { id, x: rect.left + rect.width / 2, y: rect.top + rect.height * (1 - baseY / H) } }));
      };
      if (api) {
        api.current = {
          hop: doHop,
          thud: (h) => { sqV -= h * 9; u.uJolt.value = Math.max(u.uJolt.value, h); jvy -= h * 2.4; },
          nudge: (vx) => { wobV -= vx * 0.0006; },
        };
      }
      const onGlance = (e: Event) => {
        const d = (e as CustomEvent<{ id: number; x: number; y: number }>).detail;
        if (!d || d.id === id) return;
        glance = { x: d.x, y: d.y, until: performance.now() + 1500 };
        if (Math.random() < 0.35) window.setTimeout(() => doHop(0.45), 180 + Math.random() * 260);
      };
      const onMove = (e: PointerEvent) => {
        const now = performance.now(), dt = Math.max(8, now - lastMove) / 1000;
        hvx = (e.clientX - ptr.x) / dt;
        hvy = (ptr.y - e.clientY) / dt;
        if (Math.abs(hvx) > 4000 || Math.abs(hvy) > 4000 || !ptr.seen) hvx = hvy = 0;
        ptr = { x: e.clientX, y: e.clientY, seen: true };
        lastMove = now;
        job.wake();
      };

      let last = performance.now(), time = 0, calm = false;
      const render = () => gl.render(scene, cam);

      const pose = (dt: number, now: number) => {
        syncRect();
        const cx = rect.left + rect.width / 2, cy = rect.top + rect.height * (1 - (baseY + hop.y) / H);
        // where to look: a neighbour that just hopped, else the cursor, else wander around
        let tgx = 0, tgy = 0;
        const aim = (x: number, y: number) => {
          const dx = x - cx, dy = cy - y, d = Math.hypot(dx, dy) || 1, reach = Math.min(1, d / 220);
          tgx = (dx / d) * reach;
          tgy = (dy / d) * reach;
        };
        if (glance && now < glance.until) aim(glance.x, glance.y);
        else if (ptr.seen && now - lastMove < 5000) aim(ptr.x, ptr.y);
        else {
          if (now > wander.until) wander = { x: (Math.random() - 0.5) * 1.6, y: (Math.random() - 0.4) * 1.0, until: now + 1800 + Math.random() * 2400 };
          tgx = wander.x;
          tgy = wander.y;
        }
        const k = Math.min(1, dt * 7);
        gx += (tgx - gx) * k;
        gy += (tgy - gy) * k;

        // hopping
        if (hop.y > 0 || hop.v !== 0) {
          hop.v -= 24 * unit * dt;
          hop.y += hop.v * dt;
          if (hop.y <= 0) {
            const impact = Math.min(1, Math.abs(hop.v) / (13 * unit));
            hop.y = 0;
            if (hop.v < -unit) { sqV -= impact * 9; u.uJolt.value = impact; jvy -= impact * 2.4; }
            hop.v = -hop.v * 0.26;
            if (hop.v < unit * 1.4) hop.v = 0;
          }
        }
        const grounded = hop.y <= 0.5;

        // brushing the fur
        const kx = rect.width / S, ky = rect.height / H;
        const hxl = (ptr.x - rect.left) / (kx || 1), hyl = (rect.bottom - ptr.y) / (ky || 1);
        const near = ptr.seen && Math.hypot(hxl - S / 2, hyl - (baseY + hop.y)) < r * 1.05;
        if (near && Math.hypot(hvx, hvy) > 60) {
          wobV -= hvx * 0.0006;
          inner.worldToLocal(handLocal.set(hxl, hyl, unit * 0.5));
          u.uHand.value.copy(handLocal);
          u.uStroke.value = Math.min(1, u.uStroke.value + 0.2);
          stroking += dt;
          if (stroking > 1.7 && grounded) { stroking = 0; doHop(0.5); u.uJolt.value = 0.5; }
        } else stroking = Math.max(0, stroking - dt * 0.5);
        u.uStroke.value *= Math.pow(0.05, dt);
        u.uJolt.value *= Math.pow(0.03, dt);

        // blink
        if (blink < 0 && time > blinkAt) blink = 0;
        let lid = 1;
        if (blink >= 0) {
          blink += dt / 0.15;
          lid = 1 - Math.sin(Math.min(1, blink) * Math.PI) * 0.9;
          if (blink >= 1) { blink = -1; blinkAt = time + 2 + Math.random() * 4; }
        }
        lids.forEach((g) => (g.scale.y = lid));

        // eyes, with a little jiggle on landing
        jvx += (-jx * 140 - jvx * 7) * dt;
        jvy += (-jy * 140 - jvy * 7 - hop.v * 0.0009 / (unit / 110)) * dt;
        jx += jvx * dt;
        jy += jvy * dt;
        const range = 0.035 * gaze;
        pupils.forEach((m) => {
          let tx = gx * range + jx * range * 3, ty = gy * range + jy * range * 3;
          const l = Math.hypot(tx, ty);
          if (l > range) { tx *= range / l; ty *= range / l; }
          m.position.x += (tx - m.position.x) * Math.min(1, dt * 14);
          m.position.y += (ty - m.position.y) * Math.min(1, dt * 14);
        });
        const turnK = Math.min(gaze, 1.8);
        inner.rotation.x = 0.16 - gy * 0.12 * turnK;
        inner.rotation.y = yaw + spin + gx * 0.22 * turnK * turn;
        if (grounded) spinV += (-spin * 60 - spinV * 9) * dt;
        else spinV *= 1 - 0.3 * dt;
        spin += spinV * dt;
        wobV += (-wobA * 70 - wobV * 7) * dt;
        wobA += wobV * dt;

        const target = grounded ? 0 : Math.min(0.14, Math.abs(hop.v) / (55 * unit));
        sqV += ((target - sq) * 220 - sqV * 11) * dt;
        sq += sqV * dt;
        const breath = reduced ? 1 : 1 + Math.sin(time * 2 + seed) * 0.015;
        const sy = breath * (1 + sq), sx = (2 - breath) * (1 - sq * 0.55);
        outer.position.set(S / 2 + gx * unit * 0.03, baseY + hop.y - (1 - sy) * r * 0.55, 0);
        outer.rotation.z = wobA - gx * 0.05;
        outer.scale.set(unit * sx, unit * sy, unit);
        const lift = hop.y;
        shadow.scale.set(r * 2.1 * (1 - Math.min(0.55, lift / (unit * 4))), r * 0.42, 1);
        (shadow.material as THREE.MeshBasicMaterial).opacity = 0.9 - Math.min(0.75, lift / (unit * 3.4));
        hvx *= 0.6;
        hvy *= 0.6;
        calm = grounded && !near && Math.abs(sq) < 0.004 && now - lastMove > 800 && !(glance && now < glance.until);
        if (grounded && time > nextHop && now - lastMove > 1500) {
          nextHop = time + 5 + Math.random() * 6;
          doHop(0.55);
        }
      };

      // On the site's shared clock (src/lib/perf.ts). Resting and unobserved the fur only sways, and 24 frames a second
      // look the same as 60; the cursor or a hop brings back every frame. Phones draw at most 30
      const job = frameJob(
        (now) => {
          const dt = Math.min(0.05, Math.max(0, now - last) / 1000);
          last = now;
          time += dt;
          clock.value = time;
          pose(dt, now);
          render();
        },
        () => {
          const lite = isLite();
          const resting = calm && performance.now() - lastMove > 800;
          return resting ? (lite ? 20 : 24) : lite ? 30 : 60;
        },
      );

      let io: IntersectionObserver | null = null;
      let alive = true;
      const begin = () => {
        if (!alive) return;
        if (reduced) {
          pose(0.016, performance.now());
          render();
        } else {
          window.addEventListener("pointermove", onMove, { passive: true });
          window.addEventListener("webixus-critter", onGlance);
          window.addEventListener("scroll", syncRect, { passive: true });
          io = new IntersectionObserver(([en]) => {
            if (!en.isIntersecting) job.stop();
            else if (!job.running) {
              last = performance.now();
              syncRect();
              job.start();
            }
          });
          io.observe(box);
        }
        setReady(true);
      };
      // Compile the shaders in the background where the browser allows it, then start drawing
      gl.compileAsync(scene, cam).then(begin, begin);

      return () => {
        alive = false;
        job.stop();
        io?.disconnect();
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("webixus-critter", onGlance);
        window.removeEventListener("scroll", syncRect);
        hopRef.current = () => {};
        if (api) api.current = null;
        scene.traverse((o) => {
          const m = o as THREE.Mesh;
          m.geometry?.dispose();
          const mat = m.material as THREE.Material | THREE.Material[] | undefined;
          if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
          else mat?.dispose();
        });
        blob.dispose();
        gl.dispose();
        gl.forceContextLoss();
        gl.domElement.remove();
        setReady(false);
      };
    };

    const start = async () => {
      try {
        const [T, rb, ms, bu] = await Promise.all([
          import("three"),
          import("three/examples/jsm/geometries/RoundedBoxGeometry.js"),
          import("three/examples/jsm/math/MeshSurfaceSampler.js"),
          import("three/examples/jsm/utils/BufferGeometryUtils.js"),
        ]);
        if (disposed) return;
        teardown = build({ T, RoundedBoxGeometry: rb.RoundedBoxGeometry, MeshSurfaceSampler: ms.MeshSurfaceSampler, mergeVertices: bu.mergeVertices });
      } catch {
        /* no WebGL: the page simply has no mascot */
      }
    };
    // Build when near the viewport. Release the WebGL context only once it is well away, so a long page never holds
    // many at once and scrolling a little up and down never builds the same creature again and again.
    let gen = 0, building = false, isNear = false;
    const make = () => {
      if (teardown || building) return;
      building = true;
      const g = ++gen;
      void start().then(() => {
        building = false;
        if (g !== gen) {
          teardown?.();
          teardown = null;
          if (isNear && !disposed) make();
        }
      });
    };
    const near = new IntersectionObserver(
      ([en]) => {
        isNear = en.isIntersecting;
        if (isNear) make();
      },
      { rootMargin: "600px" },
    );
    const far = new IntersectionObserver(
      ([en]) => {
        if (en.isIntersecting) return;
        gen++;
        teardown?.();
        teardown = null;
      },
      { rootMargin: isLite() ? "1000px" : "1600px" },
    );
    near.observe(box);
    far.observe(box);
    return () => {
      disposed = true;
      gen++;
      near.disconnect();
      far.disconnect();
      teardown?.();
    };
  }, [shape, rootCol, tipCol, eyes, eyeColor, furLen, gaze, strandsProp, size, scale, seed, H, unitPx, floorPx, bodyR, api]);

  return (
    <div ref={boxRef} aria-hidden={decorative || undefined} className={`pointer-events-none absolute z-20 ${className}`} style={{ width: size, height: H, ...boxStyle }}>
      <div ref={stageRef} className={`absolute inset-0 transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`} aria-hidden="true" />
      {/* With reduced motion it does not hop, but a creature that opens something stays pressable */}
      {ready && !decorative && (!still || onActivate) ? (
        <button
          type="button"
          aria-label={label}
          onPointerDown={onBodyPointerDown}
          onClick={() => {
            if (suppressClickRef?.current) { suppressClickRef.current = false; return; }
            hopRef.current();
            onActivate?.();
          }}
          className={`pointer-events-auto absolute touch-none ${onBodyPointerDown ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"} rounded-[50%] bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-black/60`}
          style={{
            width: unitPx * 1.15,
            height: unitPx * 1.05,
            left: size / 2 - (unitPx * 1.15) / 2,
            top: H - floorPx - bodyR - (unitPx * 1.05) / 2,
          }}
        />
      ) : null}
    </div>
  );
}
