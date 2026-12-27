"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import type { ToyHat } from "@/data/toys";
import { frameJob, isLite } from "@/lib/perf";

/**
 * The Webixus robot. It follows the pointer and blinks, shows heart eyes when tapped and calls
 * onActivate so the page can open the chat. Only the robot is drawn: no backdrop, nav or text.
 */

class HeartCurve extends THREE.Curve<THREE.Vector3> {
  constructor() {
    super();
  }
  getPoint(t: number, optionalTarget = new THREE.Vector3()) {
    t = t * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    return optionalTarget.set(x * 0.002, (y + 6) * 0.002, 0);
  }
}

const sharedHeartCurve = new HeartCurve();

function ResponsiveGroup({ children, scale = 1 }: { children: React.ReactNode; scale?: number }) {
  const { viewport } = useThree();
  const s = Math.min(1.1, viewport.width / 3.5) * scale;
  return <group scale={s}>{children}</group>;
}

function GlassCapsule({ color, power, intensity }: { color: string; power: number; intensity: number }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({ color: { value: new THREE.Color("#ffffff") }, power: { value: 2.5 }, intensity: { value: 0.6 } }),
    [],
  );

  useFrame(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.color.value.set(color);
      materialRef.current.uniforms.power.value = power;
      materialRef.current.uniforms.intensity.value = intensity;
    }
  });

  return (
    <mesh>
      <sphereGeometry args={[0.3, 64, 64, 0, Math.PI * 2, 0, Math.PI]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={`
          varying vec3 vNormal;
          varying vec3 vViewPosition;
          void main() {
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            vViewPosition = -mvPosition.xyz;
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * mvPosition;
          }
        `}
        fragmentShader={`
          uniform vec3 color;
          uniform float power;
          uniform float intensity;
          varying vec3 vNormal;
          varying vec3 vViewPosition;
          void main() {
            vec3 normal = normalize(vNormal);
            vec3 viewDir = normalize(vViewPosition);
            float fresnel = 1.0 - max(dot(viewDir, normal), 0.0);
            fresnel = pow(fresnel, power);
            gl_FragColor = vec4(color, fresnel * intensity);
          }
        `}
        transparent
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

const earBaseMat = new THREE.MeshStandardMaterial({ color: "#f0f0f0", roughness: 0.5 });
const earRingMat = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.3 });
const earCenterMat = new THREE.MeshStandardMaterial({ color: "#cccccc", roughness: 0.8 });
const antennaBaseMat = new THREE.MeshStandardMaterial({ color: "#999999", roughness: 0.4, metalness: 0.5 });
const antennaStickMat = new THREE.MeshStandardMaterial({ color: "#d0d0d0", roughness: 0.4, metalness: 0.2 });
const antennaTipMat = new THREE.MeshStandardMaterial({ color: "#bcea3e", roughness: 0.2, toneMapped: false });

function RobotEar({ position, scale = 1, isLeft = false, antenna = true }: { position: [number, number, number]; scale?: number; isLeft?: boolean; antenna?: boolean }) {
  const dir = isLeft ? -1 : 1;
  return (
    <group position={position} scale={scale}>
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow material={earBaseMat}>
        <cylinderGeometry args={[0.04, 0.04, 0.025, 32]} />
      </mesh>
      <mesh position={[dir * 0.012, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow material={earRingMat}>
        <torusGeometry args={[0.032, 0.008, 16, 32]} />
      </mesh>
      <mesh position={[dir * 0.012, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow material={earCenterMat}>
        <cylinderGeometry args={[0.03, 0.03, 0.005, 32]} />
      </mesh>
      {antenna && (
      <group position={[dir * 0.015, 0.035, 0]} rotation={[-0.4, 0, 0]}>
        <mesh position={[0, 0.01, 0]} castShadow receiveShadow material={antennaBaseMat}>
          <cylinderGeometry args={[0.006, 0.008, 0.02, 16]} />
        </mesh>
        <mesh position={[0, 0.06, 0]} castShadow receiveShadow material={antennaStickMat}>
          <cylinderGeometry args={[0.003, 0.003, 0.1, 8]} />
        </mesh>
        <mesh position={[0, 0.11, 0]} castShadow receiveShadow material={antennaTipMat}>
          <sphereGeometry args={[0.006, 16, 16]} />
        </mesh>
      </group>
      )}
    </group>
  );
}

/**
 * What the robot wears on its head, so every page has its own toy (src/data/toys.ts). Drawn in the head's space: the
 * glass head is a ball of radius 0.3 around the origin, its top at y 0.3. Small calm motions only.
 */
function Hat({ hat, accent }: { hat: ToyHat; accent: string }) {
  const spin = useRef<THREE.Group>(null);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: accent, roughness: 0.45 }), [accent]);
  const dark = useMemo(() => new THREE.MeshStandardMaterial({ color: "#2b2b2b", roughness: 0.5 }), []);
  const stick = useMemo(() => new THREE.MeshStandardMaterial({ color: "#d0d0d0", roughness: 0.4, metalness: 0.2 }), []);
  const gold = useMemo(() => new THREE.MeshStandardMaterial({ color: accent, roughness: 0.3, metalness: 0.55 }), [accent]);
  const mic = useMemo(
    () => new THREE.CatmullRomCurve3([new THREE.Vector3(-0.33, -0.01, 0.02), new THREE.Vector3(-0.31, -0.13, 0.16), new THREE.Vector3(-0.16, -0.17, 0.27)]),
    [],
  );
  useEffect(() => () => void [mat, dark, stick, gold].forEach((m) => m.dispose()), [mat, dark, stick, gold]);

  useFrame((state) => {
    const g = spin.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    if (hat === "propeller") g.rotation.y = t * 6;
    else if (hat === "dish") g.rotation.y = Math.sin(t * 0.8) * 0.9;
    else if (hat === "flag") g.rotation.y = Math.sin(t * 2.2) * 0.35;
    else if (hat === "sprout") g.rotation.z = Math.sin(t * 1.4) * 0.12;
    else if (hat === "bunny") g.rotation.z = Math.sin(t * 1.1) * 0.05;
  });

  if (hat === "antennae") return null;

  if (hat === "cat")
    return (
      <group>
        {[-1, 1].map((d) => (
          <mesh key={d} position={[d * 0.15, 0.28, 0]} rotation={[0, 0, -d * 0.42]} material={mat} castShadow>
            <coneGeometry args={[0.075, 0.15, 32]} />
          </mesh>
        ))}
      </group>
    );

  if (hat === "bunny")
    return (
      <group ref={spin} position={[0, 0.26, 0]}>
        {[-1, 1].map((d) => (
          <mesh key={d} position={[d * 0.09, 0.16, -0.02]} rotation={[0.08, 0, -d * 0.16]} material={mat} castShadow>
            <capsuleGeometry args={[0.04, 0.2, 8, 24]} />
          </mesh>
        ))}
      </group>
    );

  if (hat === "propeller")
    return (
      <group position={[0, 0.29, 0]}>
        <mesh position={[0, 0.03, 0]} material={stick}>
          <cylinderGeometry args={[0.008, 0.01, 0.07, 12]} />
        </mesh>
        <group ref={spin} position={[0, 0.07, 0]}>
          <mesh material={mat}>
            <sphereGeometry args={[0.02, 16, 16]} />
          </mesh>
          {[0, Math.PI].map((r) => (
            <mesh key={r} rotation={[0.25, r, 0]} position={[Math.cos(r) * 0.09, 0, 0]} material={mat} castShadow>
              <boxGeometry args={[0.16, 0.006, 0.045]} />
            </mesh>
          ))}
        </group>
      </group>
    );

  if (hat === "sprout")
    return (
      <group ref={spin} position={[0, 0.29, 0]}>
        <mesh position={[0, 0.05, 0]} material={mat}>
          <cylinderGeometry args={[0.008, 0.01, 0.1, 12]} />
        </mesh>
        {[-1, 1].map((d) => (
          <mesh key={d} position={[d * 0.055, 0.1, 0]} rotation={[0, 0, d * 0.55]} scale={[1, 0.4, 0.7]} material={mat} castShadow>
            <sphereGeometry args={[0.06, 24, 16]} />
          </mesh>
        ))}
      </group>
    );

  if (hat === "crown")
    return (
      <group position={[0, 0.24, 0]}>
        <mesh material={gold} castShadow>
          <cylinderGeometry args={[0.15, 0.17, 0.07, 40, 1, true]} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i / 5) * Math.PI * 2 + Math.PI / 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 0.15, 0.07, Math.sin(a) * 0.15]} material={gold} castShadow>
              <coneGeometry args={[0.03, 0.08, 16]} />
            </mesh>
          );
        })}
      </group>
    );

  if (hat === "headset")
    return (
      <group>
        <mesh material={mat} castShadow>
          <torusGeometry args={[0.32, 0.016, 16, 48, Math.PI]} />
        </mesh>
        <mesh material={mat}>
          <tubeGeometry args={[mic, 24, 0.008, 8, false]} />
        </mesh>
        <mesh position={[-0.16, -0.17, 0.27]} material={mat}>
          <sphereGeometry args={[0.026, 16, 16]} />
        </mesh>
      </group>
    );

  if (hat === "flag")
    return (
      <group position={[0.17, 0.22, 0]} rotation={[0, 0, -0.35]}>
        <mesh position={[0, 0.1, 0]} material={stick}>
          <cylinderGeometry args={[0.008, 0.008, 0.22, 10]} />
        </mesh>
        <group ref={spin} position={[0, 0.17, 0]}>
          <mesh position={[0.07, 0, 0]} material={mat} castShadow>
            <boxGeometry args={[0.14, 0.09, 0.008]} />
          </mesh>
        </group>
      </group>
    );

  // dish: a little radar dish on a short stem that looks around
  return (
    <group position={[0, 0.29, 0]}>
      <mesh position={[0, 0.03, 0]} material={stick}>
        <cylinderGeometry args={[0.01, 0.012, 0.06, 12]} />
      </mesh>
      <group ref={spin} position={[0, 0.07, 0]}>
        <mesh rotation={[-0.9, 0, 0]} material={mat} castShadow>
          <sphereGeometry args={[0.11, 32, 12, 0, Math.PI * 2, Math.PI * 0.62, Math.PI * 0.38]} />
        </mesh>
        <mesh position={[0, 0.03, 0.03]} material={gold}>
          <sphereGeometry args={[0.014, 12, 12]} />
        </mesh>
      </group>
    </group>
  );
}

const eyeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2, 2, 2), toneMapped: false, transparent: true });
const heartMat = new THREE.MeshBasicMaterial({ color: "#bcea3e", toneMapped: false });

function RobotEye({
  position,
  rotation,
  scale = 1,
  blinkDuration = 0.15,
  blinkCycle = 3.0,
  isLovedRef,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: number;
  blinkDuration?: number;
  blinkCycle?: number;
  isLovedRef: React.MutableRefObject<boolean>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const normalEyesRef = useRef<THREE.Group>(null);
  const heartEyeRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current || !normalEyesRef.current || !heartEyeRef.current) return;
    const isHeart = isLovedRef.current;
    normalEyesRef.current.visible = !isHeart;
    heartEyeRef.current.visible = isHeart;

    const cycle = clock.getElapsedTime() % blinkCycle;
    let targetScaleY = 1;
    if (cycle < blinkDuration && !isHeart) {
      const blinkClose = Math.sin((cycle / blinkDuration) * Math.PI);
      targetScaleY = Math.max(0.05, 1.0 - blinkClose);
    }
    groupRef.current.scale.set(scale, scale * targetScaleY, scale);
  });

  const { topPath, bottomPath } = useMemo(() => {
    const w = 0.025;
    const h = 0.035;
    const r = 0.02;
    const g = 0.005;
    const v = (x: number, y: number) => new THREE.Vector3(x, y, 0);

    const tPath = new THREE.CurvePath<THREE.Vector3>();
    tPath.add(new THREE.LineCurve3(v(-w, g), v(-w, h - r)));
    tPath.add(new THREE.QuadraticBezierCurve3(v(-w, h - r), v(-w, h), v(-w + r, h)));
    tPath.add(new THREE.LineCurve3(v(-w + r, h), v(w - r, h)));
    tPath.add(new THREE.QuadraticBezierCurve3(v(w - r, h), v(w, h), v(w, h - r)));
    tPath.add(new THREE.LineCurve3(v(w, h - r), v(w, g)));

    const bPath = new THREE.CurvePath<THREE.Vector3>();
    bPath.add(new THREE.LineCurve3(v(-w, -g), v(-w, -(h - r))));
    bPath.add(new THREE.QuadraticBezierCurve3(v(-w, -(h - r)), v(-w, -h), v(-w + r, -h)));
    bPath.add(new THREE.LineCurve3(v(-w + r, -h), v(w - r, -h)));
    bPath.add(new THREE.QuadraticBezierCurve3(v(w - r, -h), v(w, -h), v(w, -(h - r))));
    bPath.add(new THREE.LineCurve3(v(w, -(h - r)), v(w, -g)));

    return { topPath: tPath, bottomPath: bPath };
  }, []);

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      <mesh ref={heartEyeRef} visible={false} material={heartMat}>
        <tubeGeometry args={[sharedHeartCurve, 64, 0.0035, 8, true]} />
      </mesh>
      <group ref={normalEyesRef}>
        <mesh material={eyeMat}>
          <tubeGeometry args={[topPath, 20, 0.0035, 8, false]} />
        </mesh>
        <mesh material={eyeMat}>
          <tubeGeometry args={[bottomPath, 20, 0.0035, 8, false]} />
        </mesh>
      </group>
    </group>
  );
}

function generatePbrTexturesAsync(): Promise<{ colorMap: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const size = 512;
      const canvasC = document.createElement("canvas");
      const canvasB = document.createElement("canvas");
      canvasC.width = canvasB.width = size;
      canvasC.height = canvasB.height = size;
      const ctxC = canvasC.getContext("2d");
      const ctxB = canvasB.getContext("2d");

      if (ctxC && ctxB) {
        ctxC.fillStyle = "#dcdcdc";
        ctxC.fillRect(0, 0, size, size);
        ctxB.fillStyle = "#808080";
        ctxB.fillRect(0, 0, size, size);

        for (let i = 0; i < 10000; i++) {
          const x = Math.random() * size;
          const y = Math.random() * size;
          const r = 0.5 + Math.random() * 1.5;
          const isDark = Math.random() > 0.15;

          ctxC.beginPath();
          ctxC.arc(x, y, r, 0, Math.PI * 2);
          ctxC.fillStyle = isDark ? "#222222" : "#dddddd";
          ctxC.fill();

          ctxB.beginPath();
          ctxB.arc(x, y, r, 0, Math.PI * 2);
          ctxB.fillStyle = isDark ? "#000000" : "#ffffff";
          ctxB.fill();
        }
      }

      const texC = new THREE.CanvasTexture(canvasC);
      const texB = new THREE.CanvasTexture(canvasB);
      texC.wrapS = texB.wrapS = THREE.RepeatWrapping;
      texC.wrapT = texB.wrapT = THREE.RepeatWrapping;
      texC.repeat.set(6, 3);
      texB.repeat.set(6, 3);
      texC.needsUpdate = true;
      texB.needsUpdate = true;
      resolve({ colorMap: texC, bumpMap: texB });
    }, 0);
  });
}

const NECK = { baseR: 0.215, baseH: -0.05, midR: 0.28, midH: 0.02, lipBottomR: 0.295, lipBottomH: 0.045, lipTopR: 0.27, lipTopH: 0.055, innerR: 0.1, innerDropH: 0.0 };
const BODY = { bodyBevelR: 0.235, bodyBevelY: 0.34, bodyBevelT: 0.025 };

function RobotPrototype({
  color,
  pantallaColor,
  pantallaBrillo,
  blinkCycle,
  metalness,
  groupScale,
  onActivate,
  hat = "antennae",
  accent = "#bcea3e",
}: {
  hat?: ToyHat;
  accent?: string;
  color: string;
  pantallaColor: string;
  pantallaBrillo: number;
  blinkCycle: number;
  metalness: number;
  /** The scale of the parent group, so walking toward the pointer never leaves the canvas */
  groupScale: number;
  onActivate?: () => void;
}) {
  const isLovedRef = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);

  const [textures, setTextures] = useState<{ colorMap: THREE.CanvasTexture | null; bumpMap: THREE.CanvasTexture | null }>({
    colorMap: null,
    bumpMap: null,
  });

  const config = { moveSpeed: 0.35, bodyRotSpeed: 10.0, headRotSpeed: 20.0, bodyTiltX: 0.0, bodyTiltY: 0.95, headLookX: 0.3, headLookY: 1.8 };

  useFrame((state, delta) => {
    if (!bodyRef.current || !headRef.current) return;
    const dt = Math.min(delta, 0.1);
    const tx = state.pointer.x;
    const ty = state.pointer.y;

    // Room to walk: what is left of the canvas after the robot's own width, in the group's scaled units
    const maxMoveX = Math.max(0, (state.viewport.width / 2 - 0.6 * groupScale) / groupScale);
    bodyRef.current.position.x = THREE.MathUtils.lerp(bodyRef.current.position.x, tx * maxMoveX, config.moveSpeed * dt);

    const relativeX = tx - bodyRef.current.position.x / 2.5;
    const bodyTargetRotY = -relativeX * config.bodyTiltY;
    const bodyTargetRotX = relativeX * relativeX * config.bodyTiltX - ty * 0.25;
    const bodyTargetRotZ = -relativeX * 0.15;

    bodyRef.current.rotation.y = THREE.MathUtils.lerp(bodyRef.current.rotation.y, bodyTargetRotY, config.bodyRotSpeed * dt);
    bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, bodyTargetRotX, config.bodyRotSpeed * dt);
    bodyRef.current.rotation.z = THREE.MathUtils.lerp(bodyRef.current.rotation.z, bodyTargetRotZ, config.bodyRotSpeed * dt);

    headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, relativeX * config.headLookY, config.headRotSpeed * dt);
    headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -ty * config.headLookX, config.headRotSpeed * dt);
  });

  useEffect(() => {
    let mounted = true;
    let generated: { colorMap: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } | null = null;
    generatePbrTexturesAsync().then((res) => {
      if (mounted) {
        generated = res;
        setTextures(res);
      } else {
        res.colorMap.dispose();
        res.bumpMap.dispose();
      }
    });
    return () => {
      mounted = false;
      generated?.colorMap.dispose();
      generated?.bumpMap.dispose();
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      document.body.style.cursor = "";
    };
  }, []);

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    isLovedRef.current = true;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      isLovedRef.current = false;
    }, 2000);
    onActivate?.();
  };

  const neckProfile = useMemo(() => {
    const n = NECK;
    return [
      new THREE.Vector2(n.innerR, n.baseH),
      new THREE.Vector2(n.baseR, n.baseH),
      new THREE.Vector2(n.midR, n.midH),
      new THREE.Vector2(n.lipBottomR, n.lipBottomH),
      new THREE.Vector2(n.lipTopR, n.lipTopH),
      new THREE.Vector2(n.innerR, n.lipTopH),
      new THREE.Vector2(n.innerR, n.lipTopH - n.innerDropH),
    ];
  }, []);

  const headMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#111111", roughness: 1.0, metalness: 0.0 }), []);

  if (!textures.colorMap) return null;

  const bodyMaterial = (
    <meshStandardMaterial
      color={color}
      map={textures.colorMap || undefined}
      bumpMap={textures.bumpMap || undefined}
      bumpScale={0.005}
      roughness={1.0}
      metalness={metalness}
      envMapIntensity={0.0}
    />
  );

  return (
    <group
      ref={bodyRef}
      position={[0, -0.3, 0]}
      onPointerDown={handlePointerDown}
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "")}
    >
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[0.43, 64, 64, 0, Math.PI * 2, Math.PI * 0.15, Math.PI * 0.85]} />
        {bodyMaterial}
      </mesh>

      <mesh position={[0, BODY.bodyBevelY, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
        <torusGeometry args={[BODY.bodyBevelR, BODY.bodyBevelT, 32, 64]} />
        {bodyMaterial}
      </mesh>

      <mesh position={[0, 0.38, 0]} receiveShadow castShadow>
        <latheGeometry args={[neckProfile, 64]} />
        {bodyMaterial}
      </mesh>

      <group ref={headRef} position={[0, 0.6, 0]}>
        <mesh material={headMat} castShadow receiveShadow>
          <sphereGeometry args={[0.28, 64, 64, 0, Math.PI * 2, 0, Math.PI]} />
        </mesh>

        <GlassCapsule color={pantallaColor} power={3.8} intensity={pantallaBrillo} />

        <group position={[0, -0.02, 0.29]}>
          <RobotEye position={[-0.07, 0, 0]} rotation={[0, -0.2, 0]} scale={1.1} blinkDuration={0.45} blinkCycle={blinkCycle} isLovedRef={isLovedRef} />
          <RobotEye position={[0.07, 0, 0]} rotation={[0, 0.2, 0]} scale={1.1} blinkDuration={0.45} blinkCycle={blinkCycle} isLovedRef={isLovedRef} />
        </group>

        <RobotEar position={[-0.29, 0, 0]} isLeft scale={1.3} antenna={hat === "antennae"} />
        <RobotEar position={[0.29, 0, 0]} scale={1.3} antenna={hat === "antennae"} />
        <Hat hat={hat} accent={accent} />
      </group>
    </group>
  );
}

/**
 * How often the robot is drawn, on the site's shared clock (src/lib/perf.ts). While the pointer moves (and a moment
 * after, so it can settle) it gets every frame; when it only stands and blinks, 24 frames a second look the same and
 * cost far less. Phones get 30 and 20. advance draws the frame right away (the canvas runs frameloop demand).
 */
function Pace({ live }: { live: boolean }) {
  const advance = useThree((s) => s.advance);
  useEffect(() => {
    if (!live) return;
    let busyUntil = performance.now() + 2500;
    const job = frameJob(
      (now) => advance(now),
      () => {
        const busy = performance.now() < busyUntil;
        return isLite() ? (busy ? 30 : 20) : busy ? 60 : 24;
      },
    );
    const wake = () => {
      busyUntil = performance.now() + 2500;
      job.wake();
    };
    job.start();
    window.addEventListener("pointermove", wake, { passive: true });
    window.addEventListener("pointerdown", wake, { passive: true });
    return () => {
      job.stop();
      window.removeEventListener("pointermove", wake);
      window.removeEventListener("pointerdown", wake);
    };
  }, [live, advance]);
  return null;
}

/** Reads the group scale ResponsiveGroup will use, so the robot knows how far it may walk */
function ScaledRobot(props: Omit<React.ComponentProps<typeof RobotPrototype>, "groupScale"> & { scale: number }) {
  const { viewport } = useThree();
  const { scale, ...rest } = props;
  const s = Math.min(1.1, viewport.width / 3.5) * scale;
  return <RobotPrototype {...rest} groupScale={s} />;
}

export interface RobotHeroProps {
  /** Called when the robot is tapped */
  onActivate?: () => void;
  color?: string;
  scale?: number;
  pantallaColor?: string;
  pantallaBrillo?: number;
  blinkCycle?: number;
  metalness?: number;
  /** What it wears on its head and that piece's colour (src/data/toys.ts) */
  hat?: ToyHat;
  accent?: string;
  className?: string;
}

export function RobotHero({
  onActivate,
  color = "#c4c4c4",
  scale = 1,
  pantallaColor = "#00ffc6",
  pantallaBrillo = 1.2,
  blinkCycle = 3.0,
  metalness = 0.0,
  hat = "antennae",
  accent = "#bcea3e",
  className = "",
}: RobotHeroProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(true);

  // Phones, tablets and slower computers get a softer shadow and a lower pixel cap (src/lib/perf.ts)
  const [lite] = useState(isLite);

  // Stop rendering while the robot is off screen or the tab is hidden
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    let inView = true;
    const update = () => setLive(inView && !document.hidden);
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      update();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div ref={wrapRef} className={className}>
      {/* resize offsetSize: measure the layout size. Pages scale the whole desktop canvas with CSS zoom, and the
          on screen size would set the canvas too big on wide screens (the robot got cut off at the bottom) and too
          small on smaller ones (the robot sat off centre). */}
      {/* frameloop demand: Pace below decides when a frame is drawn, so a robot that is only blinking costs little */}
      <Canvas
        shadows
        dpr={[1, lite ? 1.25 : 1.5]}
        resize={{ offsetSize: true }}
        frameloop={live ? "demand" : "never"}
        camera={{ position: [0, 0.2, 6], fov: 40 }}
        gl={{ alpha: true, antialias: true, powerPreference: "default" }}
        // Each shader's build report is fetched from the graphics process, a wait that shows on a busy page: only in development
        onCreated={({ gl }) => {
          gl.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
        }}
        style={{ background: "transparent" }}
      >
        <Pace live={live} />
        <ambientLight intensity={1.15} color="#ffffff" />
        <directionalLight position={[2, 4, 4]} intensity={1.1} color="#ffffff" castShadow shadow-mapSize={[512, 512]} shadow-bias={-0.0005}>
          <orthographicCamera attach="shadow-camera" args={[-1.5, 1.5, 1.5, -1.5, 0.1, 20]} />
        </directionalLight>
        <directionalLight position={[-5, 2, -3]} intensity={0.45} color="#dfffe0" />

        <ResponsiveGroup scale={scale}>
          {/* The shadow is a soft blur, so a small texture looks the same as a big one */}
          <ContactShadows position={[0, -0.79, 0]} opacity={0.45} scale={15} resolution={lite ? 256 : 512} blur={1.7} far={2.5} color="#000000" />
          <ScaledRobot
            scale={scale}
            color={color}
            pantallaColor={pantallaColor}
            pantallaBrillo={pantallaBrillo}
            blinkCycle={blinkCycle}
            metalness={metalness}
            onActivate={onActivate}
            hat={hat}
            accent={accent}
          />
        </ResponsiveGroup>
      </Canvas>
    </div>
  );
}

export default RobotHero;
