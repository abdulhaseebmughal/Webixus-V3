import { pageOf, spoken, stopById } from "@/data/tour";

/**
 * The places Webi (the voice guide in src/components/VoiceAgent.tsx) can show on screen while it talks. The Cartesia
 * client tool show_on_site takes one of these keys as its place, and its enum must list exactly these keys (see
 * docs/voice-agent/setup.md).
 *
 * Each place points at a walkthrough stop (src/data/tour.ts), so the section it lights up and the words it hands back
 * to the agent are the same confirmed copy the Auto Walkthrough uses. facts adds the client results the agent may
 * say, in the approved words only. label is what the call panel shows under Now showing.
 */

export type Place = {
  /** A walkthrough stop id: "<page>:<section>" */
  stop: string;
  label: string;
  facts?: string;
};

export const PLACES = {
  client_results: {
    stop: "home:who",
    label: "Client results",
    facts:
      "Real clients are on screen, each with their result. Stallyckan i Mark comes up first on ChatGPT and Google AI. Rachel Edionwele's customers now order in one tap on WhatsApp. Nneka Akwitti's consulting system turns first interest into a booked consultation. Artem Solomakin paid for The Growth Blueprint without being asked.",
  },
  stallyckan_story: {
    stop: "case-studies/stallyckan:hero",
    label: "Stallyckan i Mark",
    facts:
      "Stallyckan i Mark is the business of Jeanette Kobilsek, a therapy farm in Sweden. It comes up first on ChatGPT and Google AI. Webixus has been their Official Digital Partner since July twenty twenty five, a long term partnership.",
  },
  case_studies: {
    stop: "case-studies:cases",
    label: "Case studies",
    facts: "Each story shows what the client wanted, what stood in the way, and what Webixus built. The best one to start with is Stallyckan i Mark.",
  },
  client_voices: { stop: "client-voices:featured", label: "Client voices", facts: "These are the clients' own words about working with Webixus." },
  rachel_story: { stop: "case-studies/rachel-edionwele:hero", label: "Rachel Edionwele", facts: "Webixus built Rachel's business website, and her customers now order in one tap on WhatsApp." },
  nneka_story: { stop: "case-studies/nneka-akwitti:hero", label: "Nneka Akwitti", facts: "Webixus built Nneka's consulting system for Beth Consulting, which turns first interest into a booked consultation." },
  tabiri_story: { stop: "case-studies/tabiri-augustus:hero", label: "Tabiri Augustus", facts: "Webixus built Tabiri's AI tutor platform, a clear path from his method to a booked free session." },
  live_projects: { stop: "home:projects", label: "Live projects" },
  growth_system: { stop: "home:growth-system", label: "The AI Growth System" },
  why_webixus: { stop: "home:why", label: "Why Webixus" },
  services: { stop: "home:solutions", label: "Five ways we help you grow" },
  how_we_work: { stop: "about:process", label: "How we work" },
  team: {
    stop: "about:team",
    label: "The team",
    facts: "Abdul Haseeb Mughal is the founder and CEO, and the first call is always with him. Jenny Makki is the web developer, M Faiz Khan the software developer, and Ayesha Mughal the brand designer.",
  },
  found_everywhere: { stop: "services/ai-visibility:hero", label: "Found Everywhere" },
  booked_in_your_voice: { stop: "services/booked-in-your-voice:hero", label: "Booked in Your Voice", facts: "Status: built for a client and launching soon. Never say it is live." },
  growth_blueprint: { stop: "services/growth-blueprint:hero", label: "The Growth Blueprint" },
  website_tour: { stop: "services/ai-website-tour:hero", label: "AI Website Tour", facts: "The visitor can try a tour on this site: the Walkthrough button at the top of the page." },
  full_system: { stop: "services/found-trusted-booked:hero", label: "Found · Trusted · Booked", facts: "Status: coming soon as the twenty twenty seven Edition. Never say it is live." },
  contact: { stop: "contact:form", label: "Contact", facts: "The team replies within one business day, and the first call is with Abdul." },
} satisfies Record<string, Place>;

export type PlaceKey = keyof typeof PLACES;

export const isPlace = (key: unknown): key is PlaceKey => typeof key === "string" && Object.prototype.hasOwnProperty.call(PLACES, key);

/**
 * What the agent hears back once a place is on screen: where the visitor is now and what they see, in the site's own
 * words, and what to do next. It is a plain instruction, so the agent narrates instead of reading it out.
 */
export function placeBrief(key: PlaceKey) {
  const place: Place = PLACES[key];
  const stop = stopById(place.stop);
  if (!stop) return "That part of the site could not be opened. Tell the visitor in words instead.";
  const page = pageOf(stop)?.name ?? "this";
  return [
    `Done. The visitor now sees "${stop.title}" on the ${page} page, lit up on their screen.`,
    `What it shows: ${spoken(stop).replace(/\.\.\./g, ",")}`,
    place.facts ? `Facts you may say: ${place.facts}` : "",
    "Now walk them through it like a guide: two or three short sentences in your own words, using only these facts and what you know. Point at what they see. Then ask one question that moves them forward, such as whether they want this for their own work. When they are ready, offer the Free Growth Check.",
  ]
    .filter(Boolean)
    .join(" ");
}
