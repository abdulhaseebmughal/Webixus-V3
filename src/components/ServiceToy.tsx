"use client";

import type { MutableRefObject } from "react";
import FuzzyCritter, { type CritterApi, type CritterShape } from "@/components/ui/fuzzy-critter";
import { serviceToy } from "@/data/service-toys";

/**
 * One service's fuzzy toy (src/data/service-toys.ts). decorative: only a picture, for inside a link (the Services
 * menu). Otherwise it is pressable and onActivate opens its chat (the service page hero).
 */
export default function ServiceToy({
  slug,
  size,
  strands,
  className = "",
  decorative = false,
  api,
  onActivate,
  label,
}: {
  slug: string;
  size: number;
  strands?: number;
  className?: string;
  decorative?: boolean;
  api?: MutableRefObject<CritterApi | null>;
  onActivate?: () => void;
  label?: string;
}) {
  const toy = serviceToy(slug);
  if (!toy) return null;
  return (
    <FuzzyCritter
      shape={toy.shape}
      colors={toy.colors}
      eyes={toy.eyes}
      eyeColor="#0A0A0A"
      fur={toy.fur ?? 0.95}
      gaze={2.2}
      size={size}
      strands={strands}
      scale={toy.scale}
      seed={toy.seed}
      decorative={decorative}
      api={api}
      onActivate={onActivate}
      label={label}
      className={className}
    />
  );
}

// Flat outlines of the five shapes in a 48 by 48 box, and where the two eyes sit on each
const OUTLINE: Partial<Record<CritterShape, { d: string; eyes: [number, number]; gap: number }>> = {
  funnel: { d: "M6 8H42V14L28 28V41H20V28L6 14Z", eyes: [24, 17], gap: 5 },
  pin: { d: "M24 44C19 36 11 29 11 20A13 13 0 1 1 37 20C37 29 29 36 24 44Z", eyes: [24, 19], gap: 5.5 },
  bubble: { d: "M13 9H35A9 9 0 0 1 44 18V27A9 9 0 0 1 35 36H21L12 43 14 36H13A9 9 0 0 1 4 27V18A9 9 0 0 1 13 9Z", eyes: [24, 22], gap: 6 },
  bars: { d: "M5 31H15V42H5ZM19 20H29V42H19ZM33 8H43V42H33Z", eyes: [24, 27], gap: 2.6 },
  play: { d: "M14 8 41 24 14 40Z", eyes: [21, 24], gap: 4.5 },
};

/** A small flat drawing of a service toy, for the chat header */
export function ToyGlyph({ slug, className = "size-10" }: { slug: string; className?: string }) {
  const toy = serviceToy(slug);
  const o = toy && OUTLINE[toy.shape];
  if (!toy || !o) return null;
  const [x, y] = o.eyes;
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path d={o.d} fill={toy.flat} stroke={toy.flat} strokeWidth={toy.shape === "play" ? 5 : 2} strokeLinejoin="round" />
      <rect x={x - o.gap - 1.6} y={y - 3.2} width="3.2" height="6.4" rx="1.6" fill="#0A0A0A" />
      <rect x={x + o.gap - 1.6} y={y - 3.2} width="3.2" height="6.4" rx="1.6" fill="#0A0A0A" />
    </svg>
  );
}

/** The event a page sends to open its toy's chat (src/components/HeroToy.tsx listens for it) */
export const ASK_TOY_EVENT = "webixus-ask-toy";

/**
 * A button that opens this page's toy chat from anywhere on the page, with the toy's small drawing on the left.
 * Used as the second next step in the closing band.
 */
export function AskToyButton({ slug, label = "Ask our AI anything" }: { slug: string; label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(ASK_TOY_EVENT, { detail: { slug } }))}
      className="btn-hover inline-flex h-[52px] items-center gap-2.5 rounded-[80px] bg-white pl-3 pr-7 text-[16px] font-semibold tracking-[0.01em] text-black"
    >
      <ToyGlyph slug={slug} className="size-8" />
      {label}
    </button>
  );
}
