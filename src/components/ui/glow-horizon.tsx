import type { CSSProperties } from "react";

/**
 * A glowing horizon: four soft ellipses, a bright rim over lime, green and a black core, that
 * rise into place from one edge of the section. Adapted from the Framer Motion "glow-horizon"
 * component; the entrance is now pure CSS (see .glow-* in globals.css), so no animation
 * library is shipped for it and it plays at first paint, before any JavaScript has loaded.
 */
export type GlowHorizonVariant = "top" | "bottom" | "left" | "right";

const VARIANTS: Record<GlowHorizonVariant, { axis: "x" | "y"; enter: string; rest: string; offset: string }> = {
  top: { axis: "y", enter: "0 -100%", rest: "0 -50%", offset: "0 -40%" },
  bottom: { axis: "y", enter: "0 100%", rest: "0 50%", offset: "0 40%" },
  left: { axis: "x", enter: "100% 0", rest: "50% 0", offset: "40% 0" },
  right: { axis: "x", enter: "-100% 0", rest: "-50% 0", offset: "-40% 0" },
};

/** Colours of the four arcs, from the bright rim to the dark inside. Defaults to the Webixus brand green (#8BC43D). */
export type GlowHorizonColors = {
  rim: string;
  rimShadow: string;
  outer: string;
  inner: string;
  core: string;
};

export const WEBIXUS_GLOW: GlowHorizonColors = {
  // Built from the brand green #8BC43D: its light tint on the rim, itself in the outer arc, its deep shade inside.
  rim: "#E2F4BF",
  rimShadow: "0px -4px 23px 0px rgba(139, 196, 61, 0.7)",
  outer: "#8BC43D",
  inner: "#2F5C12",
  core: "#000000",
};

export interface GlowHorizonProps {
  className?: string;
  variant?: GlowHorizonVariant;
  colors?: GlowHorizonColors;
}

export default function GlowHorizon({ className, variant = "top", colors = WEBIXUS_GLOW }: GlowHorizonProps) {
  const v = VARIANTS[variant];
  const scaleFrom = v.axis === "y" ? "1 1.5" : "1.5 1";
  const rootStyle = {
    isolation: "isolate",
    "--glow-enter": v.enter,
    "--glow-rest": v.rest,
    "--glow-scale-from": scaleFrom,
    "--glow-offset": v.offset,
  } as CSSProperties;

  const arcs: { color: string; scale: number; blur?: number; shadow?: string; delay: number; slide: boolean }[] = [
    { color: colors.rim, scale: 1.32, shadow: colors.rimShadow, delay: 1.2, slide: false },
    { color: colors.outer, scale: 1.2, blur: 31, delay: 0.6, slide: true },
    { color: colors.inner, scale: 1.24, blur: 21, delay: 0, slide: true },
    { color: colors.core, scale: 1.2, blur: 51, delay: 0, slide: true },
  ];

  return (
    <div className={`glow-root absolute h-full w-full ${className ?? ""}`} style={rootStyle}>
      {arcs.map((a, i) => (
        <div
          key={i}
          aria-hidden
          className={`absolute inset-0 rounded-[100%] ${a.slide ? "glow-arc" : ""}`}
          style={{
            scale: a.scale,
            background: a.color,
            animationDelay: `${a.delay}s`,
            ...(a.blur !== undefined && { filter: `blur(${a.blur}px)` }),
            ...(a.shadow && { boxShadow: a.shadow }),
          }}
        />
      ))}
    </div>
  );
}
