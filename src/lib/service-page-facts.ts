import { TRUST_LINE, type ServicePageData } from "@/data/service-pages";

/**
 * Everything one of the five services says on its page, written out for the AI that answers about it
 * (the robot at the top of the page and the mascots on its cards). Built from src/data/service-pages.ts,
 * so the AI always matches the page.
 */
export function serviceFacts(s: ServicePageData) {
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
