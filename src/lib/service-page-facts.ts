import { CASE_STUDIES } from "@/lib/case-studies";
import { SERVICE_PAGES, TRUST_LINE, getServicePage, type OfferDecisions, type ServicePageData } from "@/data/service-pages";
import { publishedVoices } from "@/data/client-voices";

/**
 * Everything one of the five services says on its page, written out for the AI that answers about it
 * (the robot at the top of the page and the mascots on its cards). Built from src/data/service-pages.ts,
 * so the AI always matches the page.
 */
export function serviceFacts(s: ServicePageData) {
  if (s.offer) return offerFacts(s);
  const list = (xs: string[]) => xs.map((x) => `- ${x}`).join("\n");
  const get = s.get.map((g) => `- ${g.title ? `${g.title}: ` : ""}${g.text}${g.href ? ` (its own page: ${g.href})` : ""}`).join("\n");
  const how = s.steps.length ? s.steps.map((st) => `- ${st.title}${st.text ? `: ${st.text}` : ""} Time: ${st.time}`).join("\n") : `- ${s.stepsNote ?? "[TO CONFIRM]"}`;
  const cases = s.caseStudies.length
    ? s.caseStudies.map((c) => `- ${c.client}: problem ${c.problem}. What we did ${c.whatWeDid}. Result ${c.result}. Read it at ${c.href}`).join("\n")
    : "- None published for this service yet. The page shows placeholder cards. Never name a client or a result.";
  const next = s.cta.action === "walkthrough" ? `${s.cta.label} (the Walkthrough button at the top of every page of this site)` : `${s.cta.label} (${s.cta.href})`;
  return `The service: ${s.name}
Page: /services/${s.slug}
Card title: ${s.card.title}
Headline: ${s.card.headline}
In plain words: ${s.card.subline}
Why it is easy: ${s.card.smallLine}
Who it is for: ${s.whoFor}
The problem it solves: ${s.problem}
What the client gets${s.getIntro ? ` (${s.getIntro})` : ""}:
${get}${s.getNote ? `\n${s.getNote}` : ""}
How it works:
${how}
What the client does:
${list(s.youDo)}
What Webixus does:
${list(s.weDo)}
Our promise: ${TRUST_LINE}
Case studies:
${cases}
Price and how to start:
${list(s.start)}
The next step on the page: ${next}

Anything marked [TO CONFIRM] is not decided yet. Never guess it or give a number for it. Say the team will confirm it and invite them to /contact or haseeb@webixus.com.`;
}

/** What each decision is called when the AI talks about it */
const DECISION_NAMES: [keyof OfferDecisions, string][] = [
  ["price", "Price"],
  ["payment", "Payment and length"],
  ["guarantee", "Guarantee"],
  ["timeline", "Steps and time from signing to live"],
  ["capacity", "Clients taken per month"],
];

/**
 * An offer page (a service with an offer block). Only confirmed facts. Empty decisions are named as
 * "shared on the first call", so the AI never fills them in. Every service lists plain items. (A service whose items
 * link to other services would be read as a system of parts: none does that now.)
 */
function offerFacts(s: ServicePageData) {
  const offer = s.offer!;
  const d = offer.decisions;
  const system = s.get.some((g) => g.href);
  const parts = s.get
    .map((g) => {
      if (!g.href) return `- ${g.text}`;
      const page = getServicePage(g.href.replace("/services/", ""));
      return `- ${g.title}: ${g.text}${page ? ` ${page.card.smallLine} Who it is for: ${page.whoFor}` : ""} Its own page: ${g.href}`;
    })
    .join("\n");
  // The system offer that includes this service as one of its parts, if any
  const parent = SERVICE_PAGES.find((p) => p.offer && p.get.some((g) => g.href === `/services/${s.slug}`));
  const known = DECISION_NAMES.filter(([k]) => String(d[k]).trim()).map(([k, name]) => `- ${name}: ${d[k]}`);
  const unknown = DECISION_NAMES.filter(([k]) => !String(d[k]).trim()).map(([, name]) => name.toLowerCase());
  const effort = d.effort.filter((e) => e.trim());
  const bonuses = d.bonuses.filter((b) => b.trim());
  const voices = publishedVoices().length > 0;
  const noteOnly = offer.proof === "note";
  const work = CASE_STUDIES.filter((c) => !/\bAI\b/i.test(c.kind))
    .slice(0, 4)
    .map((c) => `- ${c.name}: ${c.kind} (/case-studies/${c.slug})`)
    .join("\n");
  // A confirmed proof line of this service (src/data/service-pages.ts), the only result the AI may name
  const proof = offer.proofLine
    ? `Proof you may share: ${offer.proofLine}${offer.proofHref ? ` Read it at ${offer.proofHref}.` : ""} Never promise the same result for anyone else.\n`
    : "";
  const pastWork = offer.proofLine
    ? `${proof}The Proof section shows this and links to /case-studies${voices ? " and to client videos and reviews at /client-voices" : ""}.`
    : noteOnly
    ? `Past work: website and brand work for real clients, not AI results. The Proof section says exactly that and links to /case-studies${voices ? " and to client videos and reviews at /client-voices" : ""}.`
    : `Past work (website and brand work for real clients, not AI results):\n${work}\nMore stories at /case-studies${voices ? " and client videos and reviews at /client-voices" : ""}.`;
  const intro = system
    ? `The service: ${s.name}. This is the main offer: the full system.`
    : `The service: ${s.name}.${parent ? ` It is also one of the parts of ${parent.name} at /services/${parent.slug}.` : ""}`;
  // The page shows its sections one after another (src/components/ServicePage.tsx): nothing on it opens or closes
  const v = s.venn;
  const diagram = v
    ? `\nThe diagram near the top: three circles called ${v.parts.map((p) => p.label.replace(/\n/g, " ")).join(" and ")}. Visitors hover a circle or an overlap or the middle to read what it means.
${v.parts.map((p) => `- ${p.label.replace(/\n/g, " ")}: ${p.text}`).join("\n")}
${v.pairs.map((p) => `- Where two meet (${p.label.replace(/\n/g, " ")}): ${p.text}`).join("\n")}
- Where all three meet (${v.center.label.replace(/\n/g, " ")}): ${v.center.text}
- The arrows around it are the loop of the work: ${v.steps.join(" then ")}.`
    : "";
  const e = s.engine;
  const cards = e
    ? `\nWhat You Get is shown as ${e.cards.length} cards with small moving pictures:\n${e.cards.map((c) => `- ${c.title}: ${c.text}`).join("\n")}`
    : "";
  const layout = `The page layout: the problem under the hero then the sections one after another: ${e ? "What You Get as cards then " : ""}${v ? "a diagram of three circles then " : ""}${e ? "" : "What You Get and "}How It Works and Proof. Then a closing band with the Free Growth Check button and a short FAQ. You are the AI at the top of the page and you know all of it.${cards}${diagram}`;
  const scope = system ? "one of the three parts above" : "one of the items the client gets above";
  return `About Webixus: an AI company and AI production studio. To reach the team email haseeb@webixus.com.

${intro}
Page: /services/${s.slug}
Headline: ${s.card.headline}
The outcome: ${offer.heroText}
Who it is for: ${s.whoFor}
The problem it solves: ${s.problem}
${layout}
What the client gets: ${s.getIntro ?? ""}
${parts}
How it works (confirmed facts only):
- First call is with the founder Abdul Haseeb with no sales team.
${effort.map((e) => `- The client's part: ${e}\n`).join("")}- ${TRUST_LINE}
${known.length ? `Confirmed terms:\n${known.join("\n")}\n` : ""}${bonuses.length ? `Bonuses:\n${bonuses.map((b) => `- ${b}`).join("\n")}\n` : ""}${pastWork}
${d.aiCaseStudy.trim() ? `AI case study: ${d.aiCaseStudy}` : offer.proofLine ? "Apart from the proof above there is no AI case study to share yet. Never name any other AI client or AI result." : "There is no AI case study to share yet. Never name an AI client or an AI result."}
The next step: Start your Free Growth Check with the button on the page. It is a short conversation with the Webixus AI that gives a personal growth plan. It is free and has no sales pitch.

Strict rules for this service
- ${unknown.length ? `The ${unknown.join(" and the ")} are shared on the first call. When asked about any of them say exactly that and offer the Free Growth Check.` : "Use only the confirmed terms above."}
- Never say any price or dollar amount. Prices of other Webixus offers do not apply to this one.
- Never give a rating or a number of projects or countries.
- Never say where the team is based or name a country or city for the team. If asked say the team works online with clients in different countries and the first call is with the founder.
- Never say what material the AI is trained on beyond the client's own work and material.
- Never describe a method or a tool or a process or a report that is not written above.
- The page has only the sections named above. Never call them cards and never say they open.
- If asked whether we do something that is not ${scope} say it is not part of ${s.name} and they can ask about it on the first call or email haseeb@webixus.com.
${system ? "- When you name the three parts say they are in the What You Get section.\n" : ""}${(offer.botRules ?? []).map((r) => `- ${r}\n`).join("")}- Never create urgency or say spots are limited.`;
}

/** The four cards on each service page (src/components/ServicePage.tsx): card id is "<slug>-<part>" */
export const CARD_PARTS = {
  get: { title: "What You Get", focus: "what the client gets and who it is for and the problem it solves" },
  how: { title: "How It Works", focus: "how the work runs and what the client does and what Webixus does and the promise that nothing goes live without their yes" },
  cases: { title: "Case Studies", focus: "case studies for this service. None are published yet so never name a client or a result. Say real case studies are added only with client permission" },
  start: { title: "Price and How to Start", focus: "the price and how to start. The price and the other details are not confirmed yet so never guess a number. Give the next step on the page" },
} as const;
export type CardPart = keyof typeof CARD_PARTS;

/** What one card's mascot focuses on. The main offer page names its third card Proof. */
export function cardFocus(s: ServicePageData, part: CardPart): { title: string; focus: string } {
  if (s.offer && part === "cases")
    return { title: "Proof", focus: `our past work. It is website and brand work for real clients and not AI results. Say that honestly and point to the case studies${publishedVoices().length ? " and client voices" : ""}` };
  if (s.offer && part === "how")
    return { title: "How It Works", focus: "how it works and how little the client has to do. Use only the confirmed facts" };
  if (s.offer && part === "start")
    return { title: "Price and How to Start", focus: "how to start. Price and terms are shared on the first call. The next step is the Free Growth Check" };
  return CARD_PARTS[part];
}
