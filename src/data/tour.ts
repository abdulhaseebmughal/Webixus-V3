/**
 * The Auto Walkthrough script: for each page, the stops in order. A stop points at a section with
 * data-tour="<section>" on that page. Its text says what the visitor is looking at and why it matters,
 * and the tip says one thing they can do there. Text and tip match what the section really shows.
 *
 * The whole website tour is built from these same stops by buildPlan below, from three quick answers.
 *
 * Visible copy follows the site rule: no commas, dashes, quotation marks or exclamation marks.
 * Every title and text and tip has its Swedish in src/lib/i18n/sv.ts.
 */

export type TourStop = {
  /** Unique across the site: "<page>:<section>" */
  id: string;
  path: string;
  /** The data-tour value of the section on that page */
  section: string;
  title: string;
  text: string;
  tip?: string;
};

export type TourPage = { path: string; name: string; stops: TourStop[] };

type Row = [section: string, title: string, text: string, tip?: string];

const page = (path: string, name: string, stops: Row[]): TourPage => ({
  path,
  name,
  stops: stops.map(([section, title, text, tip]) => ({ id: `${path === "/" ? "home" : path.slice(1)}:${section}`, path, section, title, text, tip })),
});

export const TOUR: TourPage[] = [
  page("/", "Home", [
    ["hero", "AI for people who work for themselves", "Welcome to Webixus. You do the work and we build and run the AI that gets you found on Google and ChatGPT and answers in your voice and books the right clients.", "Not sure where to start? Tap the question beside the button."],
    ["about", "About our studio", "When you work for yourself you are the whole company. So we give you the team you never had. A clear plan and an AI that gets you found and answers in your voice and books the right clients.", "Tap the green mascot to ask it anything."],
    ["who", "Who we work with", "Consultants and coaches and founders and advisors. Real people who work for themselves and real results we can point to.", "Open a card to read their story."],
    ["growth-system", "The AI Growth System", "This is our main offer called the AI Growth System. People find you on Google and ChatGPT and then your AI answers them and books the call while we look after the whole thing for you."],
    ["how", "How it works", "Every project starts the same simple way. We learn your goal and then we find the problem that keeps the right clients away and then we build the AI system that fixes it.", "The free growth check below maps your goal and your problem."],
    ["stories", "What our clients say", "Now hear it from our clients. Jeanette runs a therapeutic farm in Sweden called Stallyckan i Mark and she recommends us on LinkedIn.", "Hover over a review to pause the row."],
    ["projects", "Work that speaks for itself", "These are websites we built for founders and experts and every single one of them is live right now.", "Open any card to visit the site."],
    ["solutions", "Our services", "Here are our five services side by side. Get found by AI and Google. Get booked in your voice. Get a clear plan with our founder. Or give every visitor a tour of your site.", "Open a card to see its page."],
    ["why", "Why choose Webixus", "Why Webixus? Most studios hand you one piece and walk away but we build the whole system and stay with you. That is how we reached 80 plus projects in 10 plus countries since 2024."],
    ["faq", "Everything you need to know", "Got questions about where to start or how we work or what it costs? You will find short and honest answers right here.", "Open any question to read the answer."],
    ["cta", "Ways to start", "So how do you start? Tell us a little about your business in the short form and we reply within one business day. Not ready to write? Take the Free Growth Check.", "Pick what you need help with and press Send."],
  ]),
  page("/services", "Services", [
    ["hero", "Our services", "Welcome to our services. There are five and they stand side by side so you can pick the one that fits you."],
    ["offers", "Five services", "Each card is one service with its own page. Open the one that fits you to see what you get and how it works and how to start.", "Open a card to see its page."],
    ["why", "Why one team", "We do not hand you one piece and leave. We build the whole system and stay with you after launch."],
    ["faq", "Before you decide", "Before you decide take a look at these answers about how we work and how to start.", "Open any question to read the answer."],
  ]),
  page("/services/found-trusted-booked", "Found Trusted Booked", [
    ["hero", "Found Trusted Booked", "This is the full system. We get you recommended by AI and Google. Then an AI trained on your own work answers your visitors in your voice and guides them to book a call."],
    ["offers", "How it fits together", "Hover the circles to see how the service fits together. Then scroll down for what you get and how it works and the proof.", "Hover a circle or tap the buttons under it."],
  ]),
  page("/services/ai-visibility", "Found Everywhere", [
    ["hero", "Found Everywhere", "This is Found Everywhere. It helps you show up when people ask ChatGPT or Claude or Perplexity or Google who to hire."],
    ["offers", "How it fits together", "Hover the circles to see how the service fits together. Then scroll down for what you get and how it works and the proof.", "Hover a circle or tap the buttons under it."],
  ]),
  page("/services/booked-in-your-voice", "Booked in Your Voice", [
    ["hero", "Booked in Your Voice", "This is Booked in Your Voice. An AI trained on your own work answers your visitors in your voice and guides them to book a call."],
    ["offers", "How it fits together", "Hover the circles to see how the service fits together. Then scroll down for what you get and how it works and the proof.", "Hover a circle or tap the buttons under it."],
  ]),
  page("/services/growth-blueprint", "The Growth Blueprint", [
    ["hero", "The Growth Blueprint", "This is The Growth Blueprint. A walkthrough with our founder for when you are busy but not growing."],
    ["offers", "How it fits together", "Hover the circles to see how the service fits together. Then scroll down for what you get and how it works and the proof.", "Hover a circle or tap the buttons under it."],
  ]),
  page("/services/ai-website-tour", "AI Website Tour", [
    ["hero", "AI Website Tour", "This is the AI Website Tour. An AI on your site that gives every visitor a tour."],
    ["offers", "How it fits together", "Hover the circles to see how the service fits together. Then scroll down for what you get and how it works and the proof.", "Hover a circle or tap the buttons under it."],
  ]),
  // Secondary for now: the older service area pages are hidden
  // page("/services/ai-solutions", "AI Solutions", [
  //   ["hero", "AI Solutions", "This is AI Solutions. Everything here is built around your own knowledge so it works the way you do."],
  //   ["offers", "Where most experts start", "Most experts start with Train On Your Voice. It is an AI assistant that learns from your own writing and talks and then answers your visitors in your words and books the right calls.", "Open a solution to see what is included and the plans."],
  // ]),
  // page("/services/web-solutions", "Web Solutions", [
  //   ["hero", "Web Solutions", "This is Web Solutions. We build fast and clear websites that earn trust in seconds and turn visitors into enquiries."],
  //   ["offers", "Two ways to start", "You can start in two ways. A Business Website explains what you do and makes contact easy while a Brand Portfolio shows who you are as an expert.", "Open one to see what is included and the plans."],
  // ]),
  // page("/services/content-solutions", "Content Solutions", [
  //   ["hero", "Content Solutions", "This is Content Solutions. We make video and copy that explain what you do and keep people watching."],
  //   ["offers", "Four kinds of content", "There are four kinds of content here from long form edits and reels to UGC ads and AI powered content and each one has real samples you can play.", "Play any sample right here."],
  // ]),
  // page("/services/brand-solutions", "Brand and Marketing", [
  //   ["hero", "Brand and Marketing", "This is Brand and Marketing. We shape the strategy and identity that make your business clear and easy to remember."],
  //   ["offers", "Five brand services", "There are five brand services here from strategy and logos to guidelines and design and paid ads and each one shows real work.", "Open any one to see the work and plans."],
  // ]),
  page("/case-studies", "Case Studies", [
    ["hero", "Real stories", "These are real stories. Each one shows what the client wanted and what stood in the way and what we built for them."],
    ["cases", "Start with Stallyckan", "A good place to start is Stallyckan i Mark. It is a therapeutic farm in Sweden and their story shows how we became their long term digital partner.", "Open a story to read all of it."],
    ["faq", "Your questions answered", "And if you have questions about how we work or how to start the answers are right here."],
  ]),
  page("/about", "About", [
    ["hero", "The team you never had", "Welcome to our story. Webixus is the AI company for people who work for themselves and this page answers seven questions one by one.", "Ask the chat here anything about us."],
    ["story", "Who we are", "We are the AI company for people who work for themselves. Founded in 2024 and led by our founder. And nothing goes live without your yes.", "Tap a question to jump to its answer."],
    ["why", "Why we exist", "Big companies have whole teams. You have Webixus. We build the whole system that finds the right clients and answers them and books them."],
    ["what", "What we do", "Five services and each one does one clear job. Not sure which one fits? Start with The Growth Blueprint.", "Open a card to see its page."],
    ["process", "How we work", "Four steps. The Free Growth Check and then a first call with our founder. Then we build and nothing goes live without your yes.", "Use the arrows to go through the steps."],
    ["team", "The people", "These are the people behind Webixus. It is a small and focused crew and you work with our founder Abdul Haseeb from the very first call.", "Each person has a LinkedIn link under their name."],
    ["proof", "What clients say", "Real words from real clients. Stallyckan i Mark comes up first on ChatGPT and Google AI.", "Open a card to read the full story."],
    ["next", "Your next step", "Pick the line that sounds most like you and see the one next step that fits.", "Pick a line on the left."],
  ]),
  page("/client-voices", "Client Voices", [
    ["hero", "Client voices", "This page is all about our clients in their own words and every entry links to where it was first posted."],
    ["featured", "In their own words", "Start with these short videos where clients tell their own story. Jeanette from Stallyckan is a lovely one to begin with.", "Press play on any video."],
    ["all", "Every voice", "Below you find every recommendation and review and post from LinkedIn and more.", "Filter by type at the top."],
  ]),
  page("/portfolio", "Portfolio", [
    ["hero", "Our work", "This is our work. Websites and brands and videos for founders and experts in more than 10 countries."],
    ["work", "Websites we built", "Here are business websites and personal brand sites we built and every one of them is live.", "Open any card to visit the site."],
    ["books", "Brand books", "And these are brand books and style guides we designed for our clients.", "Open one to flip through its pages."],
  ]),
  page("/contact", "Contact", [
    ["hero", "Talk to us", "This is where we talk. Send us a note and we reply within one business day with honest advice and a clear next step and no hard sell."],
    ["form", "Send a message", "Just tell us a little about your business and your goal. That is all we need to get started."],
  ]),
];

/**
 * What the voice says at each stop, written the way a person talks: contractions, commas and little pauses (...). The voice reads each ... as a short comma pause, so it never stops mid line.
 * It is only heard and never shown, so the visible copy rule does not apply here. The card still shows the text.
 * A stop without a line here is read from its text.
 */
export const SAY: Record<string, string> = {
  "home:hero": "Hi, welcome to Webixus! So, here's the short version. We are the AI company for people who work for themselves. You do the work. We build an AI that talks just like you, helps the right people find you on Google and ChatGPT... and then books the call for you.",
  "home:about": "Now, here's the thing. When you work for yourself, you are the whole company. The work, the marketing, the sales, the follow up. So we give you the team you never had.",
  "home:who": "And we have done this before. Consultants, coaches, founders, advisors. Real people who work for themselves, and real results you can check.",
  "home:growth-system": "This part is the heart of it. We call it the AI Growth System. People find you, your AI talks to them, and it books the call. And the best part? We look after the whole thing, so you don't have to.",
  "home:how": "So how do we start? Really simple. First, your goal... where do you want to be? Then, the problem... what's keeping the right clients away? And then the solution, the system we build to fix it.",
  "home:stories": "But don't just take our word for it. These are real clients. Jeanette, for example, runs a lovely therapy farm in Sweden, and she recommends us on LinkedIn.",
  "home:projects": "And here's some of our work. Websites for founders and experts... and every single one is live, right now. Go ahead, click one.",
  "home:solutions": "Here are our five services, side by side. Get found by AI and Google. Get booked in your voice. Get a clear plan with our founder... or give every visitor a tour of your site.",
  "home:why": "So why us? Honestly, most studios give you one piece and disappear. We build the whole system, and we stay with you. That's how we've done over 80 projects, in more than 10 countries.",
  "home:faq": "Not sure where to start, or how we work? It's probably answered right here. Short and honest.",
  "home:cta": "Okay, so how do you start? Just tell us a little about your business, right here in the short form. We reply within one business day... and your first call is with the founder. Not ready to write? Take the Free Growth Check.",
  "services:hero": "Welcome to our services. There are five, and they stand side by side... so you can pick the one that fits you.",
  "services:offers": "Each card is one service, with its own page. Open the one that feels right, and you'll see what you get, how it works, and how to start.",
  "services:why": "And here's what makes us different. We don't hand you one piece and walk off. We build the whole thing, and we stick around after launch.",
  "services:faq": "Still deciding? No rush. Have a look at these answers about how we work, and how to start.",
  // Secondary for now: the older service area pages are hidden
  // "services/ai-solutions:hero": "Welcome to AI Solutions. Everything here is built around your own knowledge... so it works the way you already do.",
  // "services/ai-solutions:offers": "Most experts start right here, with Train On Your Voice. Imagine an assistant that has read everything you've written, answers your visitors in your words... and books the right calls for you.",
  // "services/web-solutions:hero": "This is Web Solutions. We build websites that are fast, clear, and earn trust in just a few seconds.",
  // "services/web-solutions:offers": "There are two ways to start. A business website, if you want to explain what you do and get people in touch. Or a brand portfolio, if you want to show who you are as an expert.",
  // "services/content-solutions:hero": "This is Content Solutions. Video and words that explain what you do... and keep people watching.",
  // "services/content-solutions:offers": "You'll find four kinds of content here. Long videos, reels, UGC ads and AI content. And you can play every sample, right on this page.",
  // "services/brand-solutions:hero": "This is Brand and Marketing. It's all about making your business clear, and easy to remember.",
  // "services/brand-solutions:offers": "There are five services here. Strategy, logos, guidelines, design and paid ads. And each one shows real work we've done.",
  "case-studies:hero": "These are real stories. Each one tells you what the client wanted, what was in the way... and what we built for them.",
  "case-studies:cases": "If you read just one, make it Stallyckan i Mark. It's a therapy farm in Sweden, and it's the story of how we became their long term partner.",
  "case-studies:faq": "And if you're wondering how we work, or how to start, the answers are right here.",
  "about:hero": "Welcome! This is our story. Webixus is the AI company for people who work for themselves... and this page answers seven questions, one by one.",
  "about:story": "So, who are we? The AI company for people who work for themselves. Founded in 2024, led by our founder... and nothing goes live without your yes.",
  "about:why": "Here's why we exist. Big companies have whole teams. You have Webixus. We build the whole system that finds the right clients, answers them, and books them.",
  "about:what": "And this is what we do. Five services, and each one does one clear job. Not sure which one fits? Start with The Growth Blueprint.",
  "about:process": "Here's how it works. First, the Free Growth Check. Then a call with our founder. Then we build... and nothing goes live without your yes.",
  "about:proof": "But don't just take our word for it. These are real words from real clients. And Stallyckan i Mark comes up first on ChatGPT and Google AI.",
  "about:next": "And finally, your next step. Just pick the line that sounds most like you... and you'll see the one step that fits.",
  "about:team": "And these are the people behind it all. A small, focused crew. And you'll talk with our founder, Haseeb, from the very first call.",
  "client-voices:hero": "This page is all about our clients, in their own words. And every one links back to where they first said it.",
  "client-voices:featured": "Start with these short videos. Clients telling their own story... Jeanette from Stallyckan is a lovely one to begin with.",
  "client-voices:all": "And down here, you'll find every review, recommendation and post, from LinkedIn and more.",
  "portfolio:hero": "This is our work. Websites, brands and videos, for founders and experts in more than 10 countries.",
  "portfolio:work": "Here are websites we've built. Business sites and personal brands... and every one is live. Click any card to visit.",
  "portfolio:books": "And these are brand books we designed for our clients. Open one, and flip through the pages.",
  "contact:hero": "So, this is where we talk. Send us a message, and we'll reply within one business day. Honest advice, a clear next step, and no pushy sales. Promise.",
  "contact:form": "Just tell us a little about your business, and what you want. That's really all we need to get started.",
};
export const ALL_STOPS: TourStop[] = TOUR.flatMap((p) => p.stops);
export const stopById = (id: string) => ALL_STOPS.find((s) => s.id === id);
export const tourFor = (path: string) => TOUR.find((p) => p.path === path);

/** What is read out and timed for a stop: its spoken line, else its text. The title and the tip are on the card */
export const spoken = (s: TourStop) => SAY[s.id] ?? s.text;
/**
 * The least time a stop stays on screen: a medium reading or listening pace plus a moment to look. A tall section
 * takes longer, because the walkthrough scrolls through all of it (see Walkthrough.tsx).
 */
export const stopSeconds = (s: TourStop) => Math.max(6, Math.round(spoken(s).split(/\s+/).length * 0.34 + 2));

/** The end of a page tour: two questions, then the best next page for what they said */
export const ASK = {
  want: {
    question: "What are you looking for?",
    choices: ["Get found by AI and Google", "More booked calls", "A clear growth plan", "A tour for my visitors", "Just exploring"],
    // Secondary for now: choices: ["AI to get more clients", "A new website", "Video and content", "Brand and marketing", "Just exploring"],
  },
  friction: {
    question: "What is your biggest challenge right now?",
    choices: ["People do not find me", "Visitors do not reach out", "No time for follow up", "I am not sure yet"],
  },
};

/** Where each answer leads */
export const NEXT: Record<string, { path: string; label: string }> = {
  "Get found by AI and Google": { path: "/services/ai-visibility", label: "Found Everywhere" },
  "More booked calls": { path: "/services/booked-in-your-voice", label: "Booked in Your Voice" },
  "A clear growth plan": { path: "/services/growth-blueprint", label: "The Growth Blueprint" },
  "A tour for my visitors": { path: "/services/ai-website-tour", label: "AI Website Tour" },
  "Just exploring": { path: "/case-studies", label: "Case Studies" },
  // Secondary for now: the older service area pages are hidden
  // "AI to get more clients": { path: "/services/ai-solutions", label: "AI Solutions" },
  // "A new website": { path: "/services/web-solutions", label: "Web Solutions" },
  // "Video and content": { path: "/services/content-solutions", label: "Content Solutions" },
  // "Brand and marketing": { path: "/services/brand-solutions", label: "Brand and Marketing" },
};

/* ------------------------------------------------------------------------------------------------
   Whole website tour: three quick questions, then a tour built from the answers
------------------------------------------------------------------------------------------------ */

export const QUIZ = [
  { key: "role", question: "Who are you?", choices: ["Advisor", "Founder or entrepreneur", "Coach", "Business owner", "Just looking"] },
  { key: "want", question: "What do you want most right now?", choices: ["Get found by AI and Google", "More booked calls", "A clear growth plan", "A tour for my visitors"] },
  { key: "time", question: "How much time do you have?", choices: ["About 1 minute", "About 3 minutes", "I have time"] },
] as const;

/**
 * For each goal: the stops in story order, each with a weight. 1 is always shown, 2 is shown with about 3 minutes,
 * 3 only when they have time. The order keeps stops of one page together so the tour does not jump back and forth.
 */
const PLANS: Record<string, [string, 1 | 2 | 3][]> = {
  found: [
    ["home:hero", 1], ["home:about", 2], ["home:growth-system", 1], ["home:solutions", 2], ["home:stories", 1],
    ["services/ai-visibility:hero", 3], ["services/ai-visibility:offers", 1], ["case-studies:cases", 2], ["about:team", 2],
  ],
  booked: [
    ["home:hero", 1], ["home:growth-system", 1], ["home:how", 2], ["home:stories", 2],
    ["services/booked-in-your-voice:hero", 3], ["services/booked-in-your-voice:offers", 1], ["about:process", 3], ["about:team", 2],
  ],
  plan: [
    ["home:hero", 1], ["home:how", 1], ["home:stories", 2], ["services/growth-blueprint:hero", 3], ["services/growth-blueprint:offers", 1],
    ["client-voices:featured", 2], ["about:team", 1],
  ],
  tour: [
    ["home:hero", 1], ["home:about", 2], ["home:solutions", 2], ["services/ai-website-tour:hero", 3], ["services/ai-website-tour:offers", 1],
    ["portfolio:work", 2], ["about:team", 2],
  ],
};

const SUMMARY: Record<string, string> = {
  found: "First our AI Growth System and Found Everywhere. Then real client words and the people who build it.",
  booked: "First how the AI books calls in your voice. Then how we work and the people who build it.",
  plan: "First how every project starts and The Growth Blueprint. Then real client voices and our founder.",
  tour: "First our studio and the AI Website Tour. Then live websites and the people who build it.",
};

/* Secondary for now: the tours of the older service areas
const PLANS: Record<string, [string, 1 | 2 | 3][]> = {
  ai: [
    ["home:hero", 1], ["home:about", 2], ["home:growth-system", 1], ["home:how", 2], ["home:stories", 1], ["home:faq", 3],
    ["services/ai-solutions:offers", 1], ["case-studies:cases", 2], ["about:process", 3], ["about:team", 2],
  ],
  web: [
    ["home:hero", 1], ["home:stories", 2], ["home:growth-system", 3], ["services/web-solutions:hero", 3], ["services/web-solutions:offers", 1],
    ["portfolio:work", 1], ["case-studies:cases", 2], ["about:process", 3], ["about:team", 2],
  ],
  content: [
    ["home:hero", 1], ["home:stories", 2], ["home:growth-system", 3], ["services/content-solutions:hero", 3], ["services/content-solutions:offers", 1],
    ["client-voices:featured", 2], ["about:process", 3], ["about:team", 1],
  ],
  brand: [
    ["home:hero", 1], ["home:stories", 2], ["services/brand-solutions:hero", 3], ["services/brand-solutions:offers", 1], ["portfolio:books", 1],
    ["portfolio:work", 2], ["about:process", 3], ["about:team", 2],
  ],
};

const SUMMARY: Record<string, string> = {
  ai: "First our AI Growth System and how it works. Then real client words and the people who build it.",
  web: "First real websites we built. Then how we work and the people who build it.",
  content: "First our video and content work. Then real client voices and the people who make it.",
  brand: "First our brand work and brand books. Then live websites and the people who make it.",
};

*/

export function buildPlan(answers: { key: string; a: string }[]): { stops: string[]; summary: string; goal: string } {
  const want = answers.find((x) => x.key === "want")?.a ?? "";
  const time = answers.find((x) => x.key === "time")?.a ?? "";
  const goal = /booked/i.test(want) ? "booked" : /plan/i.test(want) ? "plan" : /tour/i.test(want) ? "tour" : "found";
  const level = /1 minute/.test(time) ? 1 : /3 minutes/.test(time) ? 2 : 3;
  const stops = PLANS[goal].filter(([, w]) => w <= level).map(([id]) => id).filter((id) => stopById(id));
  return { stops, summary: SUMMARY[goal], goal };
}

/** The best page for each goal, offered at the end of the whole website tour */
export const GOAL_PAGE: Record<string, { path: string; label: string }> = {
  found: NEXT["Get found by AI and Google"],
  booked: NEXT["More booked calls"],
  plan: NEXT["A clear growth plan"],
  tour: NEXT["A tour for my visitors"],
};
