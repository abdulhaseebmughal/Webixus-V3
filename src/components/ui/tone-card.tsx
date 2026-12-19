import type { CSSProperties } from "react";

/**
 * The site standard for a soft colour card (Home Who We Work With, the service pages What You Get, the service proof):
 * a picture area on soft graph paper in the card's own colour, a stepped pixel edge, then the words below.
 * At rest the words sit on white inside a 2px border in the card's colour. On hover the words turn the soft beige.
 * A card that opens a page also shows the hand cursor everywhere on it (a stretched link, see WhoWeWorkWith.tsx).
 *
 * Use: <article className={TONE_CARD} style={toneCardStyle(tone)}> and PIXEL_ON on the coloured squares of the edge.
 */

/** The soft beige the words turn on hover */
export const CARD_BEIGE = "#ebe8e2";

/** The colours of one card: bg is the picture area and the border */
export type CardTone = { bg: string; ink: string; soft: string; deep: string };

export const TONE_CARD =
  "group relative flex h-full flex-col overflow-hidden rounded-[20px] border-2 bg-white transition-colors duration-200 hover:bg-[var(--card-hover)]";

export const toneCardStyle = (tone: Pick<CardTone, "bg">): CSSProperties =>
  ({ borderColor: tone.bg, ["--card-hover" as string]: CARD_BEIGE }) as CSSProperties;

/** The squares of the stepped edge take the colour of the words below them: white at rest, beige on hover */
export const PIXEL_ON = "bg-white group-hover:bg-[var(--card-hover)]";

/** The graph paper behind the picture */
export const graphPaper = (bg: string): CSSProperties => ({
  backgroundColor: bg,
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.55) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
  backgroundSize: "16px 16px, 16px 16px, 96px 96px, 96px 96px",
});

/** The stepped edge between the picture and the words: 1 is a square in the colour of the words */
export const PIXELS = [
  [0, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0],
  [1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1],
];

/** The stepped pixel edge at the bottom of the picture area. Squares are sized in container units, so the picture
 *  area needs [container-type:inline-size] */
export function PixelEdge() {
  return (
    <div aria-hidden className="pointer-events-none absolute bottom-0 left-0 z-20">
      {PIXELS.map((row, r) => (
        <div key={r} className="flex h-[4.2cqw]">
          {row.map((on, c) => (
            <span key={c} className={`size-[4.2cqw] shrink-0 transition-colors duration-200 ${on ? PIXEL_ON : ""}`} />
          ))}
        </div>
      ))}
    </div>
  );
}
