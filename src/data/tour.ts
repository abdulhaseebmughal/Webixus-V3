import { CASE_STUDIES } from "@/lib/case-studies";

/**
 * The Auto Walkthrough script: for each page, the stops in order. A stop points at a section with
 * data-tour="<section>" on that page. Its title and text say what the visitor is looking at and what it means for
 * them, and the tip says the one thing they can do right there. The card also shows what comes next, so at every
 * part the visitor knows where the tour goes and what their next step is.
 *
 * The whole website tour is built from these same stops by buildPlan below, from three quick answers: who they are,
 * what they want and how much time they have. It leads with the service that fits their goal, then the proof, then
 * the founder they will talk to. Then their next step.
 *
 * Visible copy follows the site rule: no commas, dashes, quotation marks or exclamation marks.
 * The spoken line (say) is only heard, so it may talk like a person. Every title and text and tip and spoken line
 * has its Swedish in src/lib/i18n/sv.ts.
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
  /** What the voice says at this stop. Without it the text is read */
  say?: string;
};

export type TourPage = { path: string; name: string; stops: TourStop[] };

type Row = [section: string, title: string, text: string, tip?: string, say?: string];

const page = (path: string, name: string, stops: Row[]): TourPage => ({
  path,
  name,
  stops: stops.map(([section, title, text, tip, say]) => ({ id: `${path === "/" ? "home" : path.slice(1)}:${section}`, path, section, title, text, tip, say })),
});

/* Tips that more than one page uses, so they read the same everywhere */
const ASK_BOX = "Type a question in the box. The AI on this page answers right here.";
const HOVER_CARD = "Hover a card to see each part.";
const HOVER_CIRCLE = "Hover a circle to see what it does.";
const READ_STORY = "Open a card to read the full story.";
const JUMP_ASK = "Tap Ask our AI anything to jump to the question box.";
const OPEN_FAQ = "Open a question to read the answer.";
const START_LINE = "Get your free personal growth plan in about 3 minutes. Or ask our AI anything about this service.";

/** One of the five service pages: the same six parts on each, in the words of that service */
const service = (slug: string, name: string, rows: Record<"hero" | "get" | "fit" | "how" | "proof" | "start", [title: string, text: string, tip: string | undefined, say: string]>) =>
  page(
    `/services/${slug}`,
    name,
    (["hero", "get", "fit", "how", "proof", "start"] as const).map((k) => [k, ...rows[k]]),
  );

export const TOUR: TourPage[] = [
  page("/", "Home", [
    [
      "hero",
      "You do the work. AI brings the clients.",
      "Webixus is the AI company for people who work for themselves. We get you found on Google and ChatGPT. Your AI answers in your voice and books the right clients.",
      "Not sure where to start? Tap that question in the hero.",
      "Hi, and welcome to Webixus. Here's the short version... You do the work, and AI brings the clients. We get you found on Google and ChatGPT. Then your own AI answers in your voice... and books the right clients for you.",
    ],
    [
      "about",
      "The team you never had",
      "When you work for yourself you are the whole company. We give you the team you never had. A clear plan and an AI that gets you found and answers and books.",
      "Need a quick answer? Ask the helper right here.",
      "Now, here's the thing. When you work for yourself, you're the whole company. The work, the marketing, the sales, the follow up. So we become the team you never had... with a clear plan, and an AI that finds, answers and books for you.",
    ],
    [
      "who",
      "People like you",
      "Consultants and coaches and founders and advisors who run their work alone. Each card shows a real client and what changed for them.",
      READ_STORY,
      "And you're in good company. These are real people who run their work alone. A farm in Sweden that now comes up first on ChatGPT and Google AI... a coach, a bakery founder, and more. Tap any card to see what changed for them.",
    ],
    [
      "growth-system",
      "The AI Growth System",
      "Found. Answered. Booked. People find you on Google and ChatGPT. Your AI answers them in your voice. Then it books the call. We run it for you.",
      "The board is a demo of how visitors move from found to booked.",
      "This is the heart of it. We call it the AI Growth System. Found, answered, booked. People find you, your AI talks to them in your voice... and it books the call. The board is a demo of that flow. And the best part? We run the whole thing for you.",
    ],
    [
      "how",
      "Goal. Problem. Solution.",
      "Every project starts the same way. First your goal. Then what stands in the way. Only then do we build the solution.",
      "Not sure about your goal yet? That is where The Growth Blueprint starts.",
      "So how does it start? Always with the same three steps. Your goal... where you want to go. The problem... what keeps the right clients away. And only then, the solution we build for you.",
    ],
    [
      "stories",
      "What our clients say",
      "Real words from founders and experts we worked with. How the project went and what changed for them.",
      "Hover a review to pause the row.",
      "But don't just take our word for it. These are real clients, in their own words. Jeanette, for example, runs a therapy farm in Sweden... and she recommends us on LinkedIn.",
    ],
    [
      "projects",
      "Work that speaks for itself",
      "Live projects we built for founders and experts. Each one started with a business goal.",
      "Open a card to see the project.",
      "And here's some of our work. Every project started with a business goal... and every one is live right now. Go ahead, open one.",
    ],
    [
      "solutions",
      "Five ways we help you grow",
      "Get found by AI and Google. Get booked in your voice. Get a clear plan with our founder. Or give every visitor a tour of your site.",
      "Not sure which one? Start with The Growth Blueprint.",
      "Here are the five ways we help, side by side. Get found by AI and Google. Get booked in your voice. Get a clear plan with our founder... or give every visitor a tour, just like this one. Not sure which? Start with The Growth Blueprint.",
    ],
    [
      "why",
      "Why Webixus",
      "Big companies have whole teams. You have Webixus. We build the whole system for you and we stay with you after launch.",
      undefined,
      "So why us? Big companies have whole teams. You have Webixus. We build the whole system, not just one piece... and we stay with you after launch.",
    ],
    [
      "faq",
      "Honest answers",
      "What people ask before they start. Where to begin and what it costs and what we can promise.",
      OPEN_FAQ,
      "Got questions? Where to begin, what it costs, what we can promise... the honest answers are right here.",
    ],
    [
      "cta",
      "Your next step",
      "Tell us a little about you and what you need. We reply within one business day and your first call is with the founder.",
      "Not ready to write? Take the Free Growth Check.",
      "Okay, so how do you start? Just tell us a little about you, right here. We reply within one business day... and your first call is with the founder, not a sales team. Not ready to write? Take the Free Growth Check instead.",
    ],
  ]),
  page("/services", "Services", [
    [
      "hero",
      "Five ways to get found and booked",
      "Every service does one clear job. Pick the one that fits where you are today.",
      "Not sure which fits? Ask the helper at the top.",
      "Welcome to our services. There are five, and each one does one clear job... so you can pick the one that fits where you are today.",
    ],
    [
      "offers",
      "Pick the one that fits you",
      "Each card opens its own page with what you get and how it works and how to start.",
      "Open a card to see its page.",
      "Each card is one service, with its own page. Open the one that feels right, and you'll see what you get, how it works... and how to start.",
    ],
    [
      "why",
      "Why one team",
      "Big companies have whole teams. You have Webixus. We build the whole system for you and we stay with you after launch.",
      undefined,
      "And here's what makes us different. We don't hand you one piece and walk off. We build the whole thing... and we stay with you after launch.",
    ],
  ]),
  service("found-trusted-booked", "Found · Trusted · Booked", {
    hero: [
      "Found · Trusted · Booked",
      "The full system. We get you recommended by AI and Google. Then an AI trained on your own work answers your visitors in your voice and guides them to book a call.",
      ASK_BOX,
      "Welcome to the full system. Found, Trusted, Booked. First we get you recommended by AI and Google. Then an AI trained on your own work answers your visitors in your voice... and guides them to book a call with you.",
    ],
    get: [
      "What you get",
      "Three parts in one system. Found by AI and Google. Answers in your voice. Booked calls.",
      HOVER_CARD,
      "Here's what you get. Three parts, one system. You get found by AI and Google. Your visitors get answers in your voice. And the right people book a call.",
    ],
    fit: [
      "One system with three parts",
      "Getting found is half the job. Getting booked is the other half. The circles show where the parts meet.",
      HOVER_CIRCLE,
      "Getting found is half the job... getting booked is the other half. These circles show how the parts work together.",
    ],
    how: [
      "How it works",
      "Four steps. The Free Growth Check. A first call with the founder. We build the system. You approve it and take the calls.",
      undefined,
      "And here's how it works. Four simple steps. The Free Growth Check. A first call with our founder, with no sales team. Then we build it... and nothing goes live without your yes.",
    ],
    proof: [
      "Proof",
      "Getting found is proven. Stallyckan i Mark comes up first on ChatGPT and Google AI. Real clients and real projects you can read in full.",
      READ_STORY,
      "Is it real? Getting found is proven. Stallyckan i Mark, a farm in Sweden, comes up first on ChatGPT and Google AI. Open any card to read the full story.",
    ],
    start: [
      "Your next step",
      "The full system is coming soon as the 2027 Edition. Start today with the Free Growth Check and get your personal growth plan in about 3 minutes.",
      JUMP_ASK,
      "So where do you start? The full system is coming soon as the 2027 Edition... and you can start today with the Free Growth Check. It takes about three minutes, and you get your own growth plan.",
    ],
  }),
  service("ai-visibility", "Found Everywhere", {
    hero: [
      "Found Everywhere",
      "Show up when people ask ChatGPT or Claude or Perplexity or Google who to hire.",
      ASK_BOX,
      "This is Found Everywhere. When people ask ChatGPT, Claude, Perplexity or Google who to hire... this helps your name come up.",
    ],
    get: [
      "What you get",
      "Three things we do for you. We check where AI and Google see you today. We build pages they understand. We measure it every month.",
      HOVER_CARD,
      "Here's what we do for you. First, we check where AI and Google see you today... and where they don't. Then we build pages they understand. And every month we check again, so you see the progress yourself.",
    ],
    fit: [
      "Where buyers ask",
      "Buyers ask AI tools and Google who to hire. The circles show each place and how we cover it.",
      HOVER_CIRCLE,
      "Your buyers ask in different places. ChatGPT, Google, Claude and Perplexity. The circles show each one... and how we cover them all.",
    ],
    how: [
      "How it works",
      "Four steps. The Free Growth Check. A first call with the founder. We check and we build. Then we measure it every month.",
      undefined,
      "And here's how it works. The Free Growth Check. A first call with our founder. Then we check and we build... and every month we measure it again. Nothing goes live without your yes.",
    ],
    proof: [
      "Proof",
      "Stallyckan i Mark comes up first on ChatGPT and Google AI. Read how and hear it from our clients.",
      READ_STORY,
      "And yes, it works. Stallyckan i Mark comes up first on ChatGPT and Google AI. Open the case study to see how.",
    ],
    start: [
      "Your next step",
      `Be the name AI recommends. ${START_LINE}`,
      JUMP_ASK,
      "Want to be the name AI recommends? Start with the Free Growth Check. About three minutes, and it's free. Or ask our AI any question, right now.",
    ],
  }),
  service("booked-in-your-voice", "Booked in Your Voice", {
    hero: [
      "Booked in Your Voice",
      "We train an AI on your own work. It answers your visitors in your voice with answers you approve and guides them to book a call.",
      ASK_BOX,
      "This is Booked in Your Voice. We train an AI on your own work, so it answers your visitors the way you would... with answers you approve. Then it guides them to book a call.",
    ],
    get: [
      "What you get",
      "An AI on your site trained on your own work. You approve every answer. Every answer can end with a booked call.",
      HOVER_CARD,
      "Here's what you get. An AI on your site, trained on content you already have, like posts, pages or talks. You approve every answer... and every answer can end with a booked call.",
    ],
    fit: [
      "How visitors become calls",
      "Your work and your voice and your calendar meet in one AI on your site.",
      HOVER_CIRCLE,
      "Your work, your voice and your calendar... they all meet in one AI on your site.",
    ],
    how: [
      "How it works",
      "Four steps. The Free Growth Check. A first call with the founder. We train and you approve. Then it answers and books.",
      undefined,
      "Here's how it works. The Free Growth Check. A first call with our founder. Then we train the AI, and you approve every answer... before it answers your visitors and books the calls.",
    ],
    proof: [
      "Proof",
      "Built for a client and launching soon. Here is how clients describe working with us.",
      READ_STORY,
      "This one is built for a client and launching soon. Meanwhile, here's how our clients describe working with us.",
    ],
    start: [
      "Your next step",
      `It answers while you take the calls. ${START_LINE}`,
      JUMP_ASK,
      "Ready for an AI that answers while you take the calls? Start with the Free Growth Check. About three minutes, and it's free.",
    ],
  }),
  service("growth-blueprint", "The Growth Blueprint", {
    hero: [
      "The Growth Blueprint",
      "A walkthrough with our founder. We map where you want to go and find what is in the way. Then we design your clear growth plan with visuals.",
      ASK_BOX,
      "This is The Growth Blueprint. A walkthrough with our founder, for when you're busy but not growing. We map where you want to go, find what's in the way... and design your clear plan, with visuals.",
    ],
    get: [
      "What you get",
      "One walkthrough in three parts. Vision. Friction. Solution. You see the full plan before you commit.",
      HOVER_CARD,
      "Here's what you get. One walkthrough, three parts. Vision, where you want to go. Friction, what's in the way. And Solution, your clear plan... and you see the full plan before you commit.",
    ],
    fit: [
      "Three parts of one walkthrough",
      "Vision and Friction and Solution. The circles show what each part covers and where they meet.",
      HOVER_CIRCLE,
      "Vision, friction, solution. The circles show what each part covers... and where they meet.",
    ],
    how: [
      "How it works",
      "Four steps. The Free Growth Check. A first call with the founder. The walkthrough. Then your plan with visuals.",
      undefined,
      "Here's how it works. The Free Growth Check. A first call with our founder. Then the walkthrough itself... and then your clear plan, with visuals.",
    ],
    proof: [
      "Proof",
      "Real words from clients like Artem and Lisa about working with us.",
      READ_STORY,
      "Don't just take our word for it. Here's what clients like Artem and Lisa say about working with us.",
    ],
    start: [
      "Your next step",
      `From stuck to a clear plan. ${START_LINE}`,
      JUMP_ASK,
      "Ready to go from stuck to a clear plan? Start with the Free Growth Check. It's free, and it takes about three minutes.",
    ],
  }),
  service("ai-website-tour", "AI Website Tour", {
    hero: [
      "AI Website Tour",
      "Our AI gives each visitor a tour. Section by section or with a short form first. Then it shows only what fits them.",
      ASK_BOX,
      "This is the AI Website Tour. And guess what... you're in one right now. Our AI gives each visitor a tour, section by section, just like this. Or it asks what they need first... and shows only what fits them.",
    ],
    get: [
      "What you get",
      "An AI on your website that gives every visitor a tour. Section by section. A short form first. Only what fits them.",
      HOVER_CARD,
      "Here's what you get. An AI on your website that gives every visitor a tour. It walks them through section by section... or asks a few quick questions first, and shows only what fits them.",
    ],
    fit: [
      "How every visitor sees what fits",
      "Your visitor and your offers meet through an AI guide on every page.",
      HOVER_CIRCLE,
      "Your visitor, your offers, and an AI guide on every page. The circles show how they meet.",
    ],
    how: [
      "How it works",
      "Four steps. The Free Growth Check. A first call with the founder. We build your tour. You approve it and it guides every visitor.",
      undefined,
      "Here's how it works. The Free Growth Check. A first call with our founder. Then you tell us who your visitors are and what you want them to do... and we build your tour. You approve it, and then it's always on.",
    ],
    proof: [
      "Proof",
      "You are in the proof right now. This tour runs on this site. And here is what clients say about our work.",
      "Open a card to read more.",
      "And the proof? You're looking at it. This very tour runs on our own site. Imagine every visitor to your site getting a guide like this.",
    ],
    start: [
      "Your next step",
      `Your best salesperson on every page. ${START_LINE}`,
      JUMP_ASK,
      "Want a tour like this for your own visitors? Start with the Free Growth Check. It's free, and it takes about three minutes.",
    ],
  }),
  // Secondary for now: the older service area pages are hidden. Their spoken lines can be written when they come back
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
    [
      "hero",
      "Real stories behind the work",
      "Each story shows what the client wanted and what stood in the way and what we built.",
      "Ask the helper which story is closest to yours.",
      "These are real stories. Each one tells you what the client wanted, what was in the way... and what we built for them.",
    ],
    [
      "cases",
      "From goal to live result",
      "Start with Stallyckan i Mark. A farm in Sweden that now comes up first on ChatGPT and Google AI. Then find the story closest to yours.",
      "Open a story to read all of it.",
      "If you read just one, make it Stallyckan i Mark. A therapy farm in Sweden that now comes up first on ChatGPT and Google AI. Then find the story that's closest to yours.",
    ],
    ["faq", "Questions before you start", "Short honest answers about how we work and how to start.", OPEN_FAQ, "And if you're wondering how we work, or how to start... the answers are right here."],
  ]),
  // One tour for every case study page, in the words of that story (Stallyckan has its own below)
  ...CASE_STUDIES.filter((c) => c.slug !== "stallyckan").map((c) => {
    const first = c.name.split(" ")[0];
    return page(`/case-studies/${c.slug}`, c.name, [
      ["hero", c.name, c.hero.text, "Tap Visit The Website to see it live.", `This is the story of ${c.name}. ${c.hero.text}`],
      ["story", "The beginning", "Who the client is and what the project had to do.", undefined, "Let's start at the beginning. Who the client is... and what the project had to do."],
      ["built", "What we built", "What we built and what each part does.", undefined, "And here's what we built, part by part."],
      ["voice", "In their own words", `Do not just take our word for it. Hear it from ${first}.`, undefined, `Don't just take our word for it. Hear it from ${first}.`],
      ["next", "Your next step", "Want something like this for your work? Take the Free Growth Check and get your personal plan in about 3 minutes.", undefined, "Want something like this for your own work? Take the Free Growth Check. In about three minutes, you get your own plan."],
    ]);
  }),
  page("/case-studies/stallyckan", "Stallyckan i Mark", [
    [
      "hero",
      "Stallyckan i Mark",
      "How one sentence from a therapeutic farm in Sweden changed the direction of Team Webixus.",
      "Tap Visit The Website to see it live.",
      "This is the story of Stallyckan i Mark. How one sentence from a therapeutic farm in Sweden changed the direction of our whole team.",
    ],
    [
      "story",
      "One sentence",
      "Abdul asked Jeanette what matters most about her work. Her answer changed how we work.",
      undefined,
      "Abdul asked Jeanette what matters most about her work. She answered in one sentence... and it changed the direction of our entire team.",
    ],
    ["voice", "In her own words", "Do not just take our word for it. Hear it from Jeanette.", "Press play on the testimonial.", "Don't just take our word for it. Hear it from Jeanette herself."],
    [
      "partnership",
      "The partnership",
      "From a website project to an Official Digital Partnership since 14 July 2025.",
      undefined,
      "And it grew. From a website project into an Official Digital Partnership, signed on the fourteenth of July, 2025.",
    ],
    ["next", "Your next step", "Your work deserves to be found. Take the Free Growth Check and get your personal plan in about 3 minutes.", undefined, "Your work deserves to be found too. Take the Free Growth Check. In about three minutes, you get your own plan."],
  ]),
  page("/about", "About", [
    [
      "hero",
      "The team you never had",
      "We build AI for people who work for themselves. It gets you found and answers your visitors in your own voice and books the right clients.",
      "Ask the bot here anything about us.",
      "Welcome. This is our story. We build AI for people who work for themselves... it gets you found, answers your visitors in your own voice, and books the right clients.",
    ],
    [
      "story",
      "A note from the founder",
      "Abdul Haseeb started Webixus in 2024 to be the team that people who work for themselves never had. When you write to us you talk to him.",
      undefined,
      "Meet our founder, Abdul Haseeb. He started Webixus in 2024 to be the team that people who work for themselves never had. And when you write to us, you talk to him.",
    ],
    [
      "what",
      "Five services. One clear job each.",
      "Each service does one clear job. Not sure which one fits? Start with The Growth Blueprint.",
      "Open a line to see its page.",
      "This is what we do. Five services, and each one does one clear job. Not sure which one fits? Start with The Growth Blueprint.",
    ],
    [
      "process",
      "How we work",
      "Four steps from your first question to booked calls. The Free Growth Check. A call with Abdul. We build. You approve.",
      "Tap your role to start the Free Growth Check.",
      "Here's how we work. First, the Free Growth Check. Then a call with Abdul. Then we build... and nothing goes live without your yes.",
    ],
    ["team", "The people behind Webixus", "A small crew that designs and builds and ships.", "Tap a name to open their LinkedIn.", "And these are the people behind it all. A small crew that designs, builds, and ships."],
    [
      "proof",
      "Results and what clients say",
      "Official Digital Partner of Stallyckan i Mark since July 2025. And real words from real clients.",
      "Tap Read the case studies for the full stories.",
      "Don't just take our word for it. We've been the Official Digital Partner of Stallyckan i Mark since July 2025. And these are real words from real clients.",
    ],
    [
      "next",
      "Where are you right now?",
      "Tell us who you are and start the Free Growth Check. About 3 minutes and free. Your first call is with Abdul.",
      "Pick your role to begin.",
      "And finally, your next step. Tell us who you are, and start the Free Growth Check. It takes about three minutes, it's free... and your first call is with Abdul.",
    ],
  ]),
  page("/client-voices", "Client Voices", [
    [
      "hero",
      "Good work deserves to be heard",
      "Real words from the people and businesses we work with. Every entry links to where it was first posted.",
      undefined,
      "This page is all about our clients, in their own words. And every one links back to where they first said it.",
    ],
    ["featured", "Featured voices", "Start here. Clients telling their own story in their own words.", "Press play on any video.", "Start with these. Clients telling their own story... Jeanette from Stallyckan is a lovely one to begin with."],
    ["all", "Every voice", "Every recommendation and review and post in one place.", "Filter by type at the top.", "And down here, you'll find every review, recommendation and post, from LinkedIn and more."],
  ]),
  page("/portfolio", "Portfolio", [
    ["hero", "Real work for real businesses", "Selected work since 2024. Websites and brands for founders and experts.", undefined, "This is our work. Websites and brands, for founders and experts, since 2024."],
    ["work", "How we have helped clients", "Business websites and personal brand sites we built. Each one is live.", "Open any card to see it.", "Here are websites we've built. Business sites and personal brands... and every one is live. Open any card."],
    ["books", "Brand portfolios", "Brand books and style guides we designed for clients.", "Open one to flip through its pages.", "And these are brand books we designed for our clients. Open one, and flip through the pages."],
    ["faq", "Questions before you start", "Short honest answers about how we work and how to start.", OPEN_FAQ, "And if you're wondering how we work, or how to start... the answers are right here."],
  ]),
  page("/contact", "Contact", [
    [
      "hero",
      "Tell us where you want to grow",
      "Write to us and we reply within one business day with honest advice and a clear next step. No hard sell.",
      "Questions before you write? Ask the helper here.",
      "So, this is where we talk. Send us a message, and we reply within one business day. Honest advice, a clear next step... and no hard sell.",
    ],
    ["form", "Send a message", "Tell us a little about your business and your goal. That is all we need to get started.", undefined, "Just tell us a little about your business, and what you want. That's really all we need to get started."],
    ["faq", "Questions before you write", "Short honest answers about how we work and what happens next.", OPEN_FAQ, "Still have a question? The short, honest answers are right here."],
  ]),
  page("/resources", "Resources", [
    [
      "hero",
      "Honest answers before you start",
      "Real client stories and short honest answers and a free personal growth plan in one place.",
      undefined,
      "Welcome to Resources. Real client stories, short honest answers, and a free personal growth plan... all in one place.",
    ],
    ["faq", "Everything you need to know", "The questions people ask most before they start. Each answer is short and honest.", OPEN_FAQ, "These are the questions people ask most before they start. Each answer is short, and honest."],
    [
      "start",
      "Start where you are",
      "Take the Free Growth Check or see the services or read real client stories. Pick the one that fits you today.",
      "Not sure? Start with the Free Growth Check.",
      "So, where do you start? Take the Free Growth Check, see the services, or read real client stories. Pick the one that fits you today.",
    ],
  ]),
];

export const ALL_STOPS: TourStop[] = TOUR.flatMap((p) => p.stops);
export const stopById = (id: string) => ALL_STOPS.find((s) => s.id === id);
export const tourFor = (path: string) => TOUR.find((p) => p.path === path);
export const pageOf = (s: TourStop) => tourFor(s.path);

/** What is read out and timed for a stop: its spoken line, else its text. The title and the tip are on the card */
export const spoken = (s: TourStop) => s.say ?? s.text;
/**
 * The least time a stop stays on screen: a medium reading or listening pace plus a moment to look. A tall section
 * takes longer, because the walkthrough scrolls through all of it (see Walkthrough.tsx).
 */
export const stopSeconds = (s: TourStop) => Math.max(6, Math.round(spoken(s).split(/\s+/).length * 0.34 + 2));

/** The end of a page tour: two questions, then the best next page for what they said */
export const ASK = {
  want: {
    question: "What are you looking for?",
    choices: ["Get found by AI and Google", "More booked calls", "Both found and booked", "A clear growth plan", "A tour for my visitors", "Just exploring"],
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
  "Both found and booked": { path: "/services/found-trusted-booked", label: "Found · Trusted · Booked" },
  "A clear growth plan": { path: "/services/growth-blueprint", label: "The Growth Blueprint" },
  "A tour for my visitors": { path: "/services/ai-website-tour", label: "AI Website Tour" },
  "Not sure yet": { path: "/services/growth-blueprint", label: "The Growth Blueprint" },
  "Just exploring": { path: "/case-studies", label: "Case Studies" },
  // Secondary for now: the older service area pages are hidden
  // "AI to get more clients": { path: "/services/ai-solutions", label: "AI Solutions" },
  // "A new website": { path: "/services/web-solutions", label: "Web Solutions" },
  // "Video and content": { path: "/services/content-solutions", label: "Content Solutions" },
  // "Brand and marketing": { path: "/services/brand-solutions", label: "Brand and Marketing" },
};

/* ------------------------------------------------------------------------------------------------
   Whole website tour: three quick questions, then their strategy, then a route built for it
------------------------------------------------------------------------------------------------ */

export const QUIZ = [
  { key: "role", question: "Who are you?", choices: ["Advisor", "Coach or consultant", "Founder or entrepreneur", "Business owner", "Just looking"] },
  {
    key: "want",
    question: "What do you want most right now?",
    choices: ["Get found by AI and Google", "More booked calls", "Both found and booked", "A clear growth plan", "A tour for my visitors", "Not sure yet"],
  },
  { key: "time", question: "How much time do you have?", choices: ["About 1 minute", "About 3 minutes", "I have time"] },
] as const;

export type Goal = "found" | "booked" | "both" | "plan" | "tour" | "unsure";

/**
 * For each goal: the stops in order, each with a weight. 1 is always shown, 2 is shown with about 3 minutes,
 * 3 only when they have time. Strategy first: the service that fits their goal, then the proof, then the founder
 * they will talk to. Stops of one page stay together so the tour does not jump back and forth.
 */
// The service page parts with their weights: about 1 minute shows what it is and what you get and the proof, about
// 3 minutes adds how it fits and how it works, and with time the close of the page as well
const servicePlan = (slug: string): [string, 1 | 2 | 3][] => [
  [`services/${slug}:hero`, 1], [`services/${slug}:get`, 1], [`services/${slug}:fit`, 2], [`services/${slug}:how`, 2], [`services/${slug}:proof`, 1], [`services/${slug}:start`, 3],
];

const PLANS: Record<Goal, [string, 1 | 2 | 3][]> = {
  found: [
    ...servicePlan("ai-visibility"),
    ["case-studies/stallyckan:hero", 2], ["case-studies/stallyckan:story", 3], ["case-studies/stallyckan:voice", 2], ["about:story", 1], ["about:team", 3],
  ],
  booked: [...servicePlan("booked-in-your-voice"), ["home:stories", 2], ["about:story", 1], ["about:process", 2], ["about:team", 3]],
  both: [
    ...servicePlan("found-trusted-booked"),
    ["case-studies/stallyckan:hero", 2], ["case-studies/stallyckan:voice", 3], ["about:story", 1], ["about:process", 2], ["about:team", 3],
  ],
  plan: [...servicePlan("growth-blueprint"), ["client-voices:featured", 3], ["about:story", 1], ["about:process", 2], ["about:team", 2]],
  tour: [...servicePlan("ai-website-tour"), ["portfolio:work", 2], ["case-studies:cases", 3], ["about:story", 1], ["about:team", 3]],
  unsure: [
    ["home:hero", 1], ["home:who", 2], ["home:growth-system", 1], ["home:how", 1], ["home:stories", 3], ["home:solutions", 2],
    ["services/growth-blueprint:hero", 2], ["services/growth-blueprint:get", 3], ["about:story", 1], ["about:process", 3],
  ],
};

/**
 * Their strategy, shown before the route: what we would do for them in three steps, in the words of the service
 * that fits their goal. Only confirmed facts from that service page.
 */
export const STRATEGY: Record<Goal, { title: string; steps: [string, string, string] }> = {
  found: {
    title: "Be the name AI recommends.",
    steps: ["We check where ChatGPT and Google see you today", "We build pages AI and Google understand", "We measure it every month so you see the progress"],
  },
  booked: {
    title: "Turn visitors into booked calls.",
    steps: ["We train an AI on your own work", "You approve every answer before it goes live", "It answers in your voice and guides visitors to book a call"],
  },
  both: {
    title: "Get found and get booked.",
    steps: ["We get you recommended by AI and Google", "An AI trained on your own work answers in your voice", "It guides the right people to book a call with you"],
  },
  plan: {
    title: "From stuck to a clear plan.",
    steps: ["We map where you want to go", "We find what is in the way", "You see your full plan with visuals before you commit"],
  },
  tour: {
    title: "Every visitor sees what fits them.",
    steps: ["You tell us who your visitors are", "We build a tour like the one you are about to take", "It guides every visitor to their next step"],
  },
  unsure: {
    title: "Start with clarity.",
    steps: ["We map where you want to go", "We find what keeps the right clients away", "Then we build the system that fixes it"],
  },
};

/** Who the strategy is for, under its title */
export const ROLE_LINE: Record<string, string> = {
  Advisor: "Picked for you as an advisor.",
  "Coach or consultant": "Picked for you as a coach or consultant.",
  "Founder or entrepreneur": "Picked for you as a founder.",
  "Business owner": "Picked for you as a business owner.",
  "Just looking": "Picked for a first look.",
};

/**
 * How the voice opens a whole website tour, said before the first stop: who they are and what they want, in the
 * way a person would say it. Spoken only. {n} and {mins} are filled in by the walkthrough.
 */
const ROLE_SAY: Record<string, { en: string; sv: string }> = {
  Advisor: { en: "an advisor", sv: "rådgivare" },
  "Coach or consultant": { en: "a coach or consultant", sv: "coach eller konsult" },
  "Founder or entrepreneur": { en: "a founder", sv: "grundare" },
  "Business owner": { en: "a business owner", sv: "företagare" },
};
const GOAL_SAY: Record<Goal, { en: string; sv: string }> = {
  found: { en: "who wants to be found by AI and Google", sv: "som vill bli hittad av AI och Google" },
  booked: { en: "who wants more booked calls", sv: "som vill ha fler bokade samtal" },
  both: { en: "who wants to be found and booked", sv: "som vill bli hittad och bokad" },
  plan: { en: "who wants a clear growth plan", sv: "som vill ha en tydlig tillväxtplan" },
  tour: { en: "who wants a tour for your visitors", sv: "som vill ge dina besökare en rundtur" },
  unsure: { en: "who's still finding the best place to start", sv: "som fortfarande letar efter var du ska börja" },
};

export function siteIntro(role: string, goal: Goal, n: number, mins: string, lang: string) {
  const sv = lang === "sv";
  const r = ROLE_SAY[role];
  const g = GOAL_SAY[goal];
  if (sv) {
    const who = r ? `Eftersom du är ${r.sv} ${g.sv} har jag` : "Jag har";
    return `Här är din rundtur. ${who} valt ${n} korta stopp åt dig, ungefär ${mins}. Vi börjar med det som passar dig bäst.`;
  }
  const who = r ? `Since you're ${r.en} ${g.en}, I've` : "I've";
  return `Here's your tour. ${who} picked ${n} short stops for you... about ${mins}. Let's start with what fits you best.`;
}

export function goalOf(want: string): Goal {
  if (/both/i.test(want)) return "both";
  if (/booked/i.test(want)) return "booked";
  if (/plan/i.test(want)) return "plan";
  if (/tour/i.test(want)) return "tour";
  if (/not sure/i.test(want)) return "unsure";
  return "found";
}

export function buildPlan(answers: { key: string; a: string }[]): { stops: string[]; goal: Goal; role: string } {
  const want = answers.find((x) => x.key === "want")?.a ?? "";
  const time = answers.find((x) => x.key === "time")?.a ?? "";
  const role = answers.find((x) => x.key === "role")?.a ?? "";
  const goal = goalOf(want);
  const level = /1 minute/.test(time) ? 1 : /3 minutes/.test(time) ? 2 : 3;
  const stops = PLANS[goal].filter(([, w]) => w <= level).map(([id]) => id).filter((id) => stopById(id));
  return { stops, goal, role };
}

/** The best page for each goal, offered at the end of the whole website tour */
export const GOAL_PAGE: Record<Goal, { path: string; label: string }> = {
  found: NEXT["Get found by AI and Google"],
  booked: NEXT["More booked calls"],
  both: NEXT["Both found and booked"],
  plan: NEXT["A clear growth plan"],
  tour: NEXT["A tour for my visitors"],
  unsure: NEXT["Not sure yet"],
};
