/**
 * Every page has its own AI (src/data/page-bots.ts) and now also its own toy: the same friendly robot with its own body
 * colour, its own screen glow and something on its head that says what the page is about. Keyed by the page bot id.
 * A page that is not listed gets the classic grey robot with antennae.
 */

export type ToyHat = "antennae" | "cat" | "bunny" | "propeller" | "sprout" | "crown" | "headset" | "flag" | "dish";

export type Toy = {
  /** Body tint (it multiplies the stone texture, so light pastels read best) */
  body: string;
  /** What it wears on its head */
  hat: ToyHat;
  /** Colour of the head piece */
  accent: string;
  /** The screen glow it cycles through */
  screens: string[];
};

export const DEFAULT_TOY: Toy = { body: "#c4c4c4", hat: "antennae", accent: "#bcea3e", screens: ["#00ffc6", "#7ce577", "#bcea3e", "#f4ffc7"] };

export const TOYS: Record<string, Toy> = {
  // Services overview: the classic robot
  services: DEFAULT_TOY,
  // About: a curious cat in warm sand
  about: { body: "#efdcc2", hat: "cat", accent: "#e2c39b", screens: ["#ffd27a", "#ffb36b", "#f4ffc7", "#bcea3e"] },
  // Case studies: a propeller cap, ready to show the work
  "case-studies": { body: "#f3efe6", hat: "propeller", accent: "#ff7a59", screens: ["#7cc4ff", "#bcea3e", "#ffd27a", "#f4ffc7"] },
  // Contact: bunny ears, it listens
  contact: { body: "#ffd9e2", hat: "bunny", accent: "#ffc6d4", screens: ["#ff9ec4", "#ffd1e1", "#bcea3e", "#f4ffc7"] },
  // Found Trusted Booked: the full system wears the crown
  "found-trusted-booked": { body: "#b9bcbf", hat: "crown", accent: "#f2c94c", screens: ["#bcea3e", "#7ce577", "#f4ffc7", "#00ffc6"] },
  // Found Everywhere: a little radar dish that scans where you show up
  "ai-visibility": { body: "#d3e4f7", hat: "dish", accent: "#eef3f9", screens: ["#7cc4ff", "#a9d8ff", "#00ffc6", "#f4ffc7"] },
  // Booked in Your Voice: a headset with a microphone, it answers in your voice
  "booked-in-your-voice": { body: "#e6defd", hat: "headset", accent: "#f4f1ff", screens: ["#c9a7ff", "#bcea3e", "#f4ffc7", "#7cc4ff"] },
  // The Growth Blueprint: a sprout, it grows
  "growth-blueprint": { body: "#d6e9c2", hat: "sprout", accent: "#6fbf3c", screens: ["#7ce577", "#bcea3e", "#f4ffc7", "#00ffc6"] },
  // AI Website Tour: a tour guide flag
  "ai-website-tour": { body: "#ffe0c8", hat: "flag", accent: "#bcea3e", screens: ["#ffd27a", "#bcea3e", "#7cc4ff", "#f4ffc7"] },
};

export const toyFor = (id: string): Toy => TOYS[id] ?? DEFAULT_TOY;
