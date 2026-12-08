/**
 * What each service mascot knows beyond the card itself (see src/app/api/critter/route.ts).
 * Keys are solution ids: the lowercase, dash-separated card title, e.g. "train-on-your-voice", "brand-strategy".
 * Fill in only what is true. The mascot never invents anything that is not here or on the card.
 */
export type Knowledge = {
  /** Who this service is for */
  forWho?: string;
  /** What the client receives */
  deliverables?: string[];
  /** How the work runs, step by step */
  process?: string[];
  /** Typical timeline, written exactly as it should be said */
  timeline?: string;
  /** Pricing, written exactly as it should be said */
  pricing?: string;
  /** Anything else worth knowing: tools, results, differences from other options */
  facts?: string[];
  /** Ready answers to questions people really ask */
  faqs?: { q: string; a: string }[];
};

/** True for every mascot */
export const COMPANY: string[] = [
  "Webixus is an AI company and an AI production studio. It builds AI systems and AI-powered content, together with websites, brand identity and growth work.",
  "Full builds usually start at $3500 and every quote depends on the scope. Plans are on the Services page at /services.",
  "Full builds usually start at $3500 and every quote depends on the scope. Plans are on the Services page at /services.",
  "To start, book a free growth check on the Contact page or email haseeb@webixus.com. The team replies within one business day.",
];

export const KNOWLEDGE: Record<string, Knowledge> = {
  // "brand-strategy": { forWho: "...", deliverables: ["..."], process: ["..."], timeline: "...", pricing: "...", faqs: [{ q: "...", a: "..." }] },
};
