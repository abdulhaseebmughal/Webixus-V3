import type { CritterEyes, CritterShape } from "@/components/ui/fuzzy-critter";

/**
 * THE FIVE SERVICE TOYS
 *
 * Each of the five services has its own fuzzy toy. Its shape says what the service does and its colour is its own:
 *   Found · Trusted · Booked   funnel   people who find you go in at the top and booked calls come out below
 *   Found Everywhere          pin      found on the map of AI answers and Google
 *   Booked in Your Voice      bubble   a speech bubble: it answers in your voice
 *   The Growth Blueprint      bars     growth: three bars on one line, each taller than the last
 *   AI Website Tour           play     press play: the tour of your site
 * Keep it that way: a new toy's shape must show what its service does at a glance.
 *
 * The toys stand next to each service in the Services menu (src/components/Navbar.tsx) and in the hero of each
 * service page (src/components/HeroToy.tsx). The one in the hero is that service's AI: it answers through
 * /api/critter with page:<slug>, trained on the facts of its page and its answer bank (src/data/service-qa.ts).
 *
 * Safe for the browser: looks only, no prompts.
 */

export type ServiceToy = {
  shape: CritterShape;
  eyes: CritterEyes;
  /** [root, tip] fur colours */
  colors: [string, string];
  /** Per-shape size tweak, so all five look the same size */
  scale: number;
  /** Fur length (default 0.95). Shorter keeps a detailed shape clear */
  fur?: number;
  seed: number;
  /** Flat colour of the small drawing in the chat header */
  flat: string;
  /** The light tint of its page, so the page and its AI feel like one: see Accent */
  accent: Accent;
};

/**
 * The quiet Nordic tint of a service page, taken from its toy's colour. Very light, used sparingly: the turning cubes
 * and the frame of the answer demo in the hero, the Proof picture, the arrows of the circles and the closing band.
 *   cube  the turning cubes      soft  frames and pictures      wash  the closing band      deep  small marks and arrows
 */
export type Accent = { cube: string; soft: string; wash: string; deep: string };

/** Found Everywhere's soft blue: the tint the nordic look started with */
export const DEFAULT_ACCENT: Accent = { cube: "#c9d9ea", soft: "#dfe8f2", wash: "#e3eaf2", deep: "#4f7396" };

export const SERVICE_TOYS: Record<string, ServiceToy> = {
  "found-trusted-booked": {
    shape: "funnel", eyes: "pills", colors: ["#d46f78", "#f7d3d0"], scale: 0.95, seed: 21, flat: "#e0858c",
    accent: { cube: "#ecccce", soft: "#f3e0e1", wash: "#f5e7e7", deep: "#9a5a60" },
  },
  "ai-visibility": { shape: "pin", eyes: "big", colors: ["#5f8cb4", "#d3e5f3"], scale: 1, seed: 22, flat: "#7aa2c6", accent: DEFAULT_ACCENT },
  "booked-in-your-voice": {
    shape: "bubble", eyes: "pills", colors: ["#9282c6", "#e6def8"], scale: 0.95, seed: 23, flat: "#a597d3",
    accent: { cube: "#d8d0ef", soft: "#e6e1f4", wash: "#ebe7f6", deep: "#66599a" },
  },
  "growth-blueprint": {
    shape: "bars", eyes: "pills", colors: ["#6a9d34", "#dcf0bf"], scale: 0.84, fur: 0.7, seed: 24, flat: "#82b24a",
    accent: { cube: "#cfe0bd", soft: "#e0ebd4", wash: "#e7efdd", deep: "#5d7f45" },
  },
  "ai-website-tour": {
    shape: "play", eyes: "pills", colors: ["#3f9a88", "#cdeae2"], scale: 1, seed: 25, flat: "#5aae9d",
    accent: { cube: "#c4e0d8", soft: "#dbece7", wash: "#e2efeb", deep: "#3d786e" },
  },
};

export const serviceToy = (slug: string): ServiceToy | undefined => SERVICE_TOYS[slug];
export const serviceAccent = (slug: string): Accent => SERVICE_TOYS[slug]?.accent ?? DEFAULT_ACCENT;
