/**
 * THE BUILT-IN GUIDE: answers the AI chats when no AI can
 *
 * When every AI in src/lib/ai-providers.ts says no (no credits, the free daily limit used up, all busy) or none is
 * set up, /api/critter answers with this guide instead of an error. It walks the same path as the AI guides
 * (src/lib/chat-guide.ts): a clue, one question at a time, then the one service that fits and the next step. Every
 * reply ends with a Choices line, which the chat windows show as buttons to tap.
 *
 * It reads simple words in the visitor's last message and only says confirmed facts from the service pages.
 * Swedish comes from the same dictionary as the rest of the site (src/lib/i18n/sv.ts): every text below has its
 * Swedish there.
 *
 * Server only.
 */

import { SV } from "@/lib/i18n/sv";

type Msg = { role: "user" | "assistant"; content: string };

/** Where the chat is open: the service its page is about, or a client story */
export type OfflinePlace = { service?: string; story?: boolean };

type Service = { slug: string; name: string; fit: string; why: string; what: string; who: string; see: string; extra?: string };

const SERVICES: Service[] = [
  {
    slug: "found-trusted-booked",
    name: "Found · Trusted · Booked",
    fit: "Then Found · Trusted · Booked fits you best.",
    why: "It is the full system. Found by AI and Google and then booked in your voice.",
    what: "We get you recommended by AI and Google. Then an AI trained on your own work answers your visitors in your voice and guides them to book a call.",
    who: "It is for experts and businesses who want both halves together. Getting found and getting booked.",
    see: "See it at /services/found-trusted-booked.",
    extra: "It is coming as the 2027 Edition.",
  },
  {
    slug: "ai-visibility",
    name: "Found Everywhere",
    fit: "Then Found Everywhere fits you best.",
    why: "It gets your name to come up when people ask AI and Google who to hire.",
    what: "Show up when people ask ChatGPT or Claude or Perplexity or Google who to hire.",
    who: "It is for good businesses that do not show up in AI answers.",
    see: "See it at /services/ai-visibility.",
  },
  {
    slug: "booked-in-your-voice",
    name: "Booked in Your Voice",
    fit: "Then Booked in Your Voice fits you best.",
    why: "An AI trained on your own work answers people in your voice and helps them book a call.",
    what: "We train an AI on your own work. It answers your visitors in your voice with answers you approve and guides them to book a call.",
    who: "It is for people with reach and visitors but too few calls.",
    see: "See it at /services/booked-in-your-voice.",
  },
  {
    slug: "growth-blueprint",
    name: "The Growth Blueprint",
    fit: "Then The Growth Blueprint fits you best.",
    why: "You leave with a clear growth plan made with our founder.",
    what: "In a walkthrough with our founder we map where you want to go. We find what is in the way. Then we design your clear growth plan with visuals.",
    who: "It is for people who feel stuck and need a clear plan.",
    see: "See it at /services/growth-blueprint.",
  },
  {
    slug: "ai-website-tour",
    name: "AI Website Tour",
    fit: "Then AI Website Tour fits you best.",
    why: "Every visitor gets a tour that shows the pages and offers that fit them.",
    what: "Our AI gives each visitor a tour. It walks them through your site section by section or asks what they need and shows only the pages and offers that fit them.",
    who: "It is for sites where visitors arrive but do not understand the offer and leave.",
    see: "See it at /services/ai-website-tour.",
  },
];
const bySlug = (slug?: string) => SERVICES.find((s) => s.slug === slug);

// The tap answers. A visitor who taps one sends its words back, so they are matched exactly first (also in Swedish).
const C = {
  work: ["I am a consultant", "I am a coach", "I run a small business", "Just looking around"],
  block: ["Hard to find online", "No time to answer", "Visitors leave my site", "Not sure where to start"],
  need: ["Getting found", "Getting booked", "A clear plan", "Visitors who leave"],
  how: "How does it work",
  cost: "What does it cost",
  start: "Start the Growth Check",
  team: "Talk to the team",
  services: "Show me the services",
  about: "What does Webixus do",
};

const T = {
  hello: "Hi. I help you find what fits you at Webixus in two or three quick questions.",
  helloService: "Hi. Ask me anything about this service.",
  helloStory: "Hi. Ask me anything about this story.",
  askWork: "What kind of work do you do?",
  askBlock: "What gets in the way most right now?",
  askNeed: "Which sounds closest to what you need?",
  askHowOrCost: "Do you want to know how it works or what it costs?",
  thanks: "Thanks. That helps.",
  thanksTold: "Thanks for telling me.",
  good: "Good question.",
  moreClients: "More clients. Got it.",
  helps: "Here is how it helps.",
  growth: "The easy first step is the Free Growth Check. It is free and gives you a personal growth plan in about 3 minutes.",
  startHere: "Lovely. Tap Start the Growth Check below and it opens right here. It takes about 3 minutes and it is free.",
  price:
    "Every business needs something different. So the price and the timeline are shared on your first call with the founder before any work starts. The Free Growth Check costs nothing.",
  contact: "You can write on the Contact page at /contact or email haseeb@webixus.com. The team replies within one business day and your first call is with our founder Abdul Haseeb.",
  about:
    "Webixus is the AI company for people who work for themselves. We map where you want to go and build the AI that gets you found on Google and ChatGPT and books the right clients.",
  list: [
    "There are five.",
    "Found Everywhere gets you found by AI and Google.",
    "Booked in Your Voice answers people and books calls in your voice.",
    "The Growth Blueprint gives you a clear plan.",
    "AI Website Tour shows each visitor what fits them.",
    "Found · Trusted · Booked is the full system.",
    "All five are at /services.",
  ],
  proof: "You can read real client stories at /case-studies and see our work at /portfolio.",
  story: "The full story is right here on this page.",
  looking: "No problem. Take your time.",
  welcome: "Glad to help.",
};

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^\p{L}\p{N}·\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

/** The visitor tapped this answer: its English or its Swedish */
const tapped = (m: string, labels: string | string[]) =>
  (Array.isArray(labels) ? labels : [labels]).some((l) => norm(l) === m || (SV[l] && norm(SV[l]) === m));

// Simple words that tell what the visitor means, in English and Swedish
const RX = {
  start: /growth check|get(ting)? started|how do (i|we) (start|begin)|first step|tillväxtkoll|kom(ma)? igång/,
  cost: /price|pricing|\bcosts?\b|how much|budget|expensive|\bfees?\b|\bpris|kostar|kostnad/,
  team: /talk to|speak to|contact|your email|email you|call (you|the|abdul|haseeb)|human|real person|kontakt|prata med|mejla/,
  how: /how does (it|this) work|how it works|what do i get|process|hur fungerar|hur funkar|vad får jag/,
  who: /who is (it|this) for|for whom|is it for me|right for me|fit for me|vem passar|för vem|passar (det|den) mig/,
  services: /services|what do you offer|offers|tjänster|vad erbjuder/,
  about: /what (does|is) webixus|who are you|what do you do|about webixus|growth system|vad gör webixus|vilka är ni|vad gör ni/,
  proof: /your work|portfolio|case stud|client stor|examples|results|proof|reviews|ert arbete|kundcase|resultat|exempel/,
  looking: /just looking|looking around|browsing|just curious|tittar bara|kikar/,
  thanks: /^(thanks|thank you|thx|ok|okay|great|cool|nice|perfect|bye|tack|toppen|bra|hej då)\b/,
  hello: /^(hi|hello|hey|hej|hejsan|hallå|salam|assalam|good (morning|afternoon|evening))( there| webi)?$/,
  both: /\bboth\b|everything|all of (it|them)|full system|trusted|båda|\ballt\b/,
  found: /found|find me|findable|visib|google|chatgpt|\bseo\b|\brank|recommend|invisible|nobody knows|hard to find|hittad|hitta mig|synas|syns inte|svår att hitta/,
  booked: /no time|time to answer|answer|repl(y|ies)|booked|booking|book calls|calls|messages|enquir|inquir|\bmiss|slip|ingen tid|svara|bokad|bokning|boka samtal/,
  tour: /website|web site|\bsite\b|visitors?|leave|bounce|tour|hemsida|webbplats|besökare|lämnar/,
  blueprint: /blueprint|not sure|unsure|stuck|where to start|clear plan|a plan|strategy|direction|confused|not growing|vet inte|osäker|sitter fast|kört fast|tydlig plan/,
  clients: /more clients|more customers|more leads|more sales|grow|fler kunder|växa/,
  work: /consult|coach|advis|founder|freelanc|business|agency|therap|lawyer|accountant|trainer|speaker|author|owner|i run|i am a|i m a|jag är|konsult|rådgiv|grundare|företag|driver eget/,
};

/** The service the guide spoke about last, so How does it work knows which one */
function lastService(messages: Msg[], place: OfflinePlace) {
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i];
    if (m.role !== "assistant") continue;
    // The list of all five points to none of them
    const named = SERVICES.filter((s) => m.content.includes(s.name));
    if (named.length === 1) return named[0];
    if (named.length > 1) break;
  }
  return bySlug(place.service);
}

/** One reply of the built-in guide, in the visitor's language, ending with its Choices line */
export function offlineReply(messages: Msg[], place: OfflinePlace, lang: unknown): string {
  const t = (s: string) => (lang === "sv" ? (SV[s] ?? s) : s);
  const say = (parts: string[], choices: string[]) => `${parts.map(t).join(" ")}\nChoices: ${choices.map(t).join(" / ")}`;

  const last = [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
  const m = norm(last);
  // A question gets a nod to the question, anything else a thank you
  const nod = /\?\s*$/.test(last) || /^(what|how|who|why|when|where|which|can|could|do|does|is|are|will|vad|hur|vem|varför|när|var|vilken|vilka|kan|är|gör)\b/.test(m) ? T.good : T.thanksTold;
  const asked = (q: string) => messages.some((x) => x.role === "assistant" && (x.content.includes(q) || (!!SV[q] && x.content.includes(SV[q]))));
  const home = bySlug(place.service);
  const next = [C.start, C.team, C.services];

  // A service that fits: why it fits and the easy first step
  const fits = (s: Service) => say([s.fit, s.why, ...(s.extra ? [s.extra] : []), s.see, T.growth], [C.how, C.start, C.team]);
  // Learn what is in the way, or once that was asked, land on the Growth Check
  const ask = (lead: string[]) => (asked(T.askBlock) ? say([...lead, T.growth], next) : say([...lead, T.askBlock], C.block));

  // 1. Tap answers, exactly
  if (tapped(m, [C.block[0], C.need[0]])) return fits(bySlug("ai-visibility")!);
  if (tapped(m, [C.block[1], C.need[1]])) return fits(bySlug("booked-in-your-voice")!);
  if (tapped(m, [C.block[2], C.need[3]])) return fits(bySlug("ai-website-tour")!);
  if (tapped(m, [C.block[3], C.need[2]])) return fits(bySlug("growth-blueprint")!);
  if (tapped(m, C.work[3])) return say([T.looking, T.growth, T.askNeed], C.need);
  if (tapped(m, C.work.slice(0, 3))) return ask([T.thanks]);

  // 2. Questions and wishes the visitor types
  if (tapped(m, C.start) || RX.start.test(m)) return say([T.startHere], [C.start, C.team]);
  if (RX.cost.test(m)) return say([T.price], [C.start, C.team]);
  if (RX.team.test(m)) return say([T.contact], [C.start, C.services]);
  if (RX.how.test(m)) {
    const s = lastService(messages, place);
    return s ? say([s.what, ...(s.extra ? [s.extra] : []), s.see, T.growth], [C.start, C.cost, C.team]) : say([T.about, T.askBlock], C.block);
  }
  if (RX.who.test(m)) {
    const s = lastService(messages, place);
    return s ? say([s.who, s.see, T.growth], [C.how, C.start, C.team]) : say([T.about, T.askWork], C.work);
  }
  if (RX.services.test(m)) return say([...T.list, T.askNeed], C.need);
  if (RX.about.test(m)) return say([T.about, T.askWork], C.work);
  if (RX.proof.test(m)) return ask([T.proof]);
  if (RX.looking.test(m)) return say([T.looking, T.growth, T.askNeed], C.need);
  if (RX.thanks.test(m) && m.split(" ").length <= 4) return say([T.welcome, T.growth], next);
  if (RX.hello.test(m) || !m) {
    if (place.story) return say([T.helloStory], [C.services, C.start, C.team]);
    if (home) return say([T.helloService, T.askHowOrCost], [C.how, C.cost, C.start]);
    return say([T.hello, T.askWork], C.work);
  }

  // 3. What is in the way, in their own words
  if (RX.both.test(m)) return fits(bySlug("found-trusted-booked")!);
  if (RX.found.test(m)) return fits(bySlug("ai-visibility")!);
  if (RX.booked.test(m)) return fits(bySlug("booked-in-your-voice")!);
  if (RX.tour.test(m)) return fits(bySlug("ai-website-tour")!);
  if (RX.blueprint.test(m)) return fits(bySlug("growth-blueprint")!);
  if (RX.clients.test(m)) return ask([T.moreClients]);

  // 4. Anything else: on a story page the story and the first step, on a service page that service,
  // elsewhere learn about them one question at a time
  if (place.story) return say([nod, T.story, T.growth], next);
  if (home && !asked(home.what)) return say([nod, T.helps, home.what, T.growth], [C.start, C.cost, C.team]);
  if (RX.work.test(m)) return ask([T.thanks]);
  if (!asked(T.askWork) && !asked(T.askBlock) && messages.filter((x) => x.role === "user").length <= 2) return say([T.thanks, T.askWork], C.work);
  return ask([nod]);
}

/** Every text the guide says, for the check that each has its Swedish (scripts and tests) */
export const OFFLINE_TEXTS = [
  ...SERVICES.flatMap((s) => [s.fit, s.why, s.what, s.who, s.see, ...(s.extra ? [s.extra] : [])]),
  ...Object.values(T).flat(),
  ...Object.values(C).flat(),
];
