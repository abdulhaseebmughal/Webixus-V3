/**
 * The questions and answers of the site FAQ (home shows five, Resources shows all; also work and contact).
 * The page AIs (src/data/page-bots.ts) learn from them too, so every answer is a confirmed fact:
 * no price, no timeline, no guarantee and no number that is not decided. Those are shared on the first call.
 * The service pages show no FAQ (their own questions stay in offer.faq in src/data/service-pages.ts, not shown).
 * Every question and answer has its Swedish in src/lib/i18n/sv.ts.
 */
export const FAQ: [question: string, answer: string][] = [
  [
    "What does Webixus do?",
    "We are the AI company for people who work for themselves. We map where you want to go. Then we build the AI that gets you found on Google and ChatGPT and answers your visitors in your voice and books the right clients. We build it. You take the calls.",
  ],
  [
    "Who is Webixus for?",
    "People who work for themselves. Consultants and coaches and founders and advisors and every expert who runs their work alone. If you do the work and want the right clients to find you and book you we are built for you.",
  ],
  [
    "I do not know where to start. Can you help?",
    "Yes. That is exactly where we start. Begin with the Free Growth Check. It is a short chat with our AI and in about 3 minutes you get a personal growth plan. For the full picture The Growth Blueprint is a walkthrough with our founder. We map where you want to go and what is in the way and design your clear plan. You see the full plan before you commit.",
  ],
  [
    "What is the Free Growth Check?",
    "A short conversation with the Webixus AI about where you want to go and what is in the way. In about 3 minutes you get a personal growth plan. It is free and there is no sales pitch.",
  ],
  [
    "Which service is right for me?",
    "We have five. Found Everywhere helps you show up when people ask AI and Google who to hire. Booked in Your Voice answers your visitors in your voice and guides them to book a call. AI Website Tour guides every visitor through your site. The Growth Blueprint maps your clear growth plan with our founder. Found · Trusted · Booked is the full system from getting found to getting booked and comes as the 2027 Edition. Not sure? The founder helps you choose on the first call.",
  ],
  [
    "Do I need to be good with tech?",
    "No. We do the technical work. Your part is to tell us about your work and approve what we build. Nothing goes live without your yes.",
  ],
  [
    "I already have a website. Do I need a new one?",
    "Not always. Our AI can work with the pages and offers you already have. The founder looks at your site on the first call and tells you what fits.",
  ],
  [
    "What does it cost and how long does it take?",
    "Every business needs something different. So the price and the timeline are shared on your first call with the founder before any work starts. The Free Growth Check costs nothing.",
  ],
  [
    "Can you guarantee results?",
    "No one can promise what ChatGPT or Google will show or recommend. So we do not promise numbers. You see the plan first and you approve the work. Nothing goes live without your yes. Real client stories are on our Case Studies page.",
  ],
  [
    "How do we get started?",
    "Start your Free Growth Check. In about 3 minutes you get a personal growth plan. Then your first call is with our founder Abdul Haseeb. There is no sales team. Prefer to write? Use the Contact page or email haseeb@webixus.com and we reply within one business day.",
  ],
];

/** Home shows only five of them (the rest are one click away on Resources), picked by question so the order can change */
const HOME_PICK = [
  "What does Webixus do?",
  "I do not know where to start. Can you help?",
  "What is the Free Growth Check?",
  "What does it cost and how long does it take?",
  "Can you guarantee results?",
];
export const HOME_FAQ = HOME_PICK.map((q) => FAQ.find(([question]) => question === q)).filter(
  (item): item is [string, string] => Boolean(item),
);
