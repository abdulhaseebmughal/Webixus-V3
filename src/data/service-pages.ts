/**
 * The five Webixus services: every line on the service cards (/services and the home page), the navbar menu, the
 * footer and the detail pages (/services/[slug]) comes from here. ServiceCards and ServicePage only handle the layout.
 * These five are the only services on the site for now. The older service areas (src/data/services.ts and the pages
 * in src/lib/offers.tsx) are secondary and hidden. All five stand side by side: none is a part inside another.
 *
 * Old addresses redirect to the new ones (next.config.ts): chosen-system to found-trusted-booked,
 * vision-friction-lift to growth-blueprint, guided-walkthrough to ai-website-tour.
 *
 * Anything marked [TO CONFIRM] is a visible placeholder on purpose: replace it with the real
 * value once it is confirmed. Never fill it with made up numbers, prices or results.
 *
 * Every page has an `offer` block whose decisions are empty strings until they are confirmed, and an empty
 * decision is never shown on the page or said by its AI. Fill a decision there and it appears.
 *
 * Visible text follows the site copy rules: no dashes, hyphens, quotation marks, commas or
 * exclamation marks.
 */

/** What the main button does: go to a page or a section, open the site walkthrough, or open the Free Growth Check
 * (or the booking link in src/data/booking.ts once it is set). */
export type ServiceCta = { label: string; href?: string; action?: "walkthrough" | "growth-check" };

/**
 * Decisions for the main offer page. An empty string or empty list means not decided yet: it stays hidden
 * on the page and the AI says those details are shared on the first call.
 */
export type OfferDecisions = {
  /** D4 */
  price: string;
  /** D5: payment split or monthly fee or length in months */
  payment: string;
  /** D6: the guarantee and its conditions */
  guarantee: string;
  /** D7: steps and days from signing to live */
  timeline: string;
  /** D8: what the client does */
  effort: string[];
  /** D9: clients per month. Empty means no urgency message anywhere */
  capacity: string;
  /** D11 */
  bonuses: string[];
  /** D12: path of the AI case study once the client has said yes to showing it */
  aiCaseStudy: string;
};

/** An offer page: the hero line, the problem under the hero, the closing band and a short FAQ */
export type ProofSpec =
  | { case: string; line: string; badge?: string }
  | { voice: string; line: string }
  | { tour: true; line: string };

export type OfferPage = {
  /** Browser title and the alt text of the share image */
  seo: { title: string; ogAlt: string };
  heroText: string;
  problemTitle: string;
  problemText: string;
  secondaryCta: ServiceCta;
  decisions: OfferDecisions;
  band: { title: string; text: string; reassurance: string[] };
  /** Only answers that are confirmed */
  faq: [question: string, answer: string][];
  /** The Proof card: real project tiles, or only the honest note with the links. Default: projects */
  proof?: "projects" | "note";
  /** A confirmed proof line for this service, shown on its Proof card and known to its AI */
  proofLine?: string;
  /** Where the proof can be read in full */
  proofHref?: string;
  /** A case study shown as a card in the Proof section (its slug in src/lib/case-studies.ts) */
  proofCase?: string;
  /** A client voice shown as a card in the Proof section (its id in src/data/client-voices.ts) */
  proofVoice?: string;
  /**
   * The proof cards on the right of the Proof section (src/components/ProofCards.tsx), in order. A case study with its
   * confirmed result, or one whole sentence of an approved client voice word for word (a voice card whose sentence is
   * not in that voice's quote is left out), or the card that starts the tour of this site.
   */
  proofCards?: ProofSpec[];
  /** Extra rules for the AI on this page only */
  botRules?: string[];
};

/** One area of the circle diagram: the words in the diagram, and the line shown next to it on hover */
export type VennPart = { label: string; text: string };

/**
 * The three circle diagram on a service page (src/components/ServiceVenn.tsx). Visitors hover a circle, an overlap
 * or the middle and read what it means. The arrows around it are the loop the work follows.
 */
export type ServiceVenn = {
  /** Heading next to the diagram */
  title: string;
  /** Shown next to the diagram until something is hovered */
  intro: string;
  /** Top left, top right, bottom. A line break in a label splits it in the diagram */
  parts: [VennPart, VennPart, VennPart];
  /** Where two circles overlap: top left with top right, top left with bottom, top right with bottom */
  pairs: [VennPart, VennPart, VennPart];
  /** Where all three meet */
  center: VennPart;
  /** The loop of arrows, read clockwise from the top. Each arrow sits by the circle in the same position */
  steps: [string, string, string];
};

/** One card of the light card system (src/components/ServiceEngine.tsx): a small live picture, then a title and a line */
export type EngineCard = {
  title: string;
  text: string;
  /** Which live picture it shows */
  graphic: "answers" | "pages" | "monthly" | "chat";
  /** The small icon above the title. Default: the one that belongs to the picture */
  icon?: "search" | "file" | "calendar" | "chat" | "flag" | "compass" | "map";
  /**
   * The words inside the picture. Left out, each picture uses its Found Everywhere words.
   * answers: items are the four corner cards, sub the line under each, chip the mark on each, center the middle pill.
   * pages: items are the page titles, chip the mark on each page.
   * monthly: title of the card, items are the rows that get a check, counter the word before the number (empty hides it).
   * chat: items are the visitor messages, chip the mark on the answer, center the button under it.
   */
  art?: { title?: string; items?: string[]; sub?: string; chip?: string; center?: string; counter?: string };
  /** Its soft colour */
  tone: "blue" | "pink" | "sage";
};

/**
 * The small demo in the nordic hero: tabs on top, the question typed, a line, then three rows. A row with words shows
 * them, an empty row is a soft bar, and the marked row is the lime pill. hint is the line under the ask box.
 */
export type HeroDemo = { tabs: string[]; lead: string; rows: [string, string, string]; mark: number; hint: string };

/** What the client gets, as the light card system: a heading and a line beside it, then the cards */
export type ServiceEngine = { title: string; text: string; cards: EngineCard[] };

/** One deliverable. With a title it shows as "title" plus text; with href the card links to that page. */
export type ServiceItem = { title?: string; text: string; href?: string };

/** One step of How it works, with its timeline. */
export type ServiceStep = { title: string; text?: string; time: string };

/** A real case study (only with client permission). Until one exists the page shows placeholder cards. */
export type ServiceCase = { client: string; problem: string; whatWeDid: string; result: string; href: string };

export type ServicePageData = {
  slug: string;
  /** Service name, shown above the hero headline */
  name: string;
  card: {
    headline: string;
    /** About 35 characters at most, one line */
    subline: string;
    /** About 35 characters at most */
    smallLine: string;
    badge: string;
    /** Shown under the card. 35 characters at most */
    title: string;
    /** Short deliverable names shown as chips on the card */
    chips: string[];
  };
  whoFor: string;
  problem: string;
  getIntro?: string;
  get: ServiceItem[];
  /** Extra line under What you get */
  getNote?: string;
  steps: ServiceStep[];
  /** Shown in How it works while the steps are not confirmed yet */
  stepsNote?: string;
  youDo: string[];
  weDo: string[];
  cta: ServiceCta;
  caseStudies: ServiceCase[];
  /** Price and how to start */
  start: string[];
  /** Only on the main offer page */
  offer?: OfferPage;
  /** The circle diagram that explains how the service fits together */
  venn?: ServiceVenn;
  /**
   * nordic: the light Scandinavian look (soft blue, pink, sage and cloud) on this page, with the card system below.
   * Approved on Found Everywhere and used on all five service pages.
   */
  look?: "nordic";
  /** What the client gets as live cards (used with the nordic look) */
  engine?: ServiceEngine;
  /** Nordic hero: questions buyers ask AI, shown one after another in the ask box and in the answer demo */
  asks?: string[];
  /** Nordic hero: the demo under the ask box. Default: the Found Everywhere demo (AI tools and your name) */
  demo?: HeroDemo;
  /** Nordic How It Works: the path from the first step to the work, in order (no numbers) */
  flow?: { title: string; text: string }[];
};

/** The trust line used on every service page */
export const TRUST_LINE = "Nothing goes live without your yes.";

/** Same on every card */
export const CARD_PILL = "See how it works ↓";

/** The main button of the offer page */
export const PRIMARY_CTA: ServiceCta = { label: "Start your Free Growth Check", action: "growth-check" };

export const SERVICE_PAGES: ServicePageData[] = [
  // 1. The full system: found by AI and Google, then booked in your voice. Status: coming soon (2027 Edition).
  {
    slug: "found-trusted-booked",
    name: "Found · Trusted · Booked",
    card: {
      headline: "Found · Trusted · Booked",
      subline: "Found by AI · Booked in Your Voice",
      smallLine: "Less chasing · Easier converting",
      badge: "2027 Edition",
      title: "Found · Trusted · Booked: AI System",
      chips: ["Found by AI and Google", "Answers in your voice", "Booked calls"],
    },
    whoFor: "Experts and businesses who want both halves together. Getting found and getting booked.",
    look: "nordic",
    asks: [
      "Who is the best advisor for founders near me?",
      "Which coach should I hire to grow my firm?",
      "Who can help me win more of the right clients?",
      "Which consultant do people trust for this?",
    ],
    demo: {
      tabs: ["ChatGPT", "Google", "Your site", "Your calendar"],
      lead: "Found then answered then booked",
      rows: ["Your name comes up", "It answers in your voice", "A call is booked"],
      mark: 2,
      hint: "This is what your buyers ask AI",
    },
    flow: [
      { title: "Free Growth Check", text: "A short conversation with the Webixus AI. You get a personal growth plan." },
      { title: "First call with the founder", text: "You talk to Abdul Haseeb himself. There is no sales team." },
      { title: "We build the system", text: "We get you recommended by AI and Google. We train an AI on your own work to answer and book." },
      { title: "You take the calls", text: "You approve the work before it goes live. Nothing goes live without your yes." },
    ],
    engine: {
      title: "What you get",
      text: "The full system. Found by AI and Google. Booked in your voice.",
      cards: [
        { title: "Found by AI and Google", text: "We get you recommended by AI and Google so the right people find you.", graphic: "answers", tone: "blue" },
        {
          title: "Answers in your voice",
          text: "An AI trained on your own work answers your visitors in your voice.",
          graphic: "chat",
          tone: "pink",
          art: { items: ["Do you work with founders like me?", "How does working with you start?", "Can I see your work?"], chip: "In your voice", center: "Book a call" },
        },
        {
          title: "Booked calls",
          text: "It guides them to book a call with you. You take the calls.",
          graphic: "monthly",
          icon: "calendar",
          tone: "sage",
          art: { title: "Your calendar", items: ["Monday", "Tuesday", "Wednesday", "Thursday"], counter: "Week" },
        },
      ],
    },
    venn: {
      title: "One system with three parts",
      intro: "Getting found is half the job. Getting booked is the other half. Hover each circle to see what it does and where they meet.",
      parts: [
        { label: "Found", text: "We get you recommended by AI and Google so the right people find you." },
        { label: "Trusted", text: "An AI trained on your own work answers your visitors in your voice." },
        { label: "Booked", text: "It guides them to book a call with you. You take the calls." },
      ],
      pairs: [
        { label: "Seen and\nunderstood", text: "People find you and get answers in your own words." },
        { label: "The right\npeople book", text: "The visitors AI and Google send you get a clear path to a call." },
        { label: "Answers lead\nto calls", text: "Every answer can end with a booked call." },
      ],
      center: { label: "Found · Trusted\n· Booked", text: "All three working as one system. We build it. You take the calls." },
      steps: ["They search", "They ask", "They book"],
    },
    problem: "Getting found is half the job. Getting booked is the other half.",
    getIntro: "The full system. Found by AI and Google. Booked in your voice.",
    // Plain items without links: every service stands on its own, none is a part inside another
    get: [
      { text: "We get you recommended by AI and Google" },
      { text: "An AI trained on your own work answers your visitors in your voice" },
      { text: "It guides them to book a call with you" },
    ],
    // Steps and the split of work live in offer.decisions below (D7 and D8)
    steps: [],
    youDo: [],
    weDo: [],
    cta: PRIMARY_CTA,
    caseStudies: [],
    start: [],
    offer: {
      seo: { title: "Found · Trusted · Booked: AI Client Acquisition | Webixus", ogAlt: "Found · Trusted · Booked by Webixus. Found by AI. Booked in your voice." },
      heroText: "We get you recommended by AI and Google. Then an AI trained on your own work answers your visitors in your voice and guides them to book a call.",
      problemTitle: "Getting found is half the job.",
      problemText: "Getting booked is the other half. We build it. You take the calls.",
      secondaryCta: { label: "See how it works", href: "#offer-cards" },
      decisions: {
        price: "",
        payment: "",
        guarantee: "",
        timeline: "",
        effort: ["Approve the work before it goes live."],
        capacity: "",
        bonuses: [],
        aiCaseStudy: "",
      },
      band: {
        title: "We build it. You take the calls.",
        text: "Get your free personal growth plan in about 3 minutes. Or ask our AI anything about this service right now.",
        reassurance: ["Nothing goes live without your yes", "First call is with the founder with no sales team", "The Free Growth Check is free"],
      },
      faq: [
        ["Who is it for?", "Experts and businesses who want both halves together. Getting found by AI and Google and getting booked in their own voice."],
        ["What do I get?", "We get you recommended by AI and Google. Then an AI trained on your own work answers your visitors in your voice and guides them to book a call."],
        ["Is it available now?", "It is coming soon as the 2027 Edition. You can start with the Free Growth Check today."],
        ["Who will I talk to first?", "You talk to our founder Abdul Haseeb. There is no sales team."],
        ["What does it cost?", "Price and terms are shared on the first call."],
      ],
      proof: "note",
      proofLine: "Getting found is proven. Stallyckan i Mark comes up first on ChatGPT and Google AI.",
      proofHref: "/case-studies/stallyckan",
      proofCase: "stallyckan",
      proofCards: [
        { case: "stallyckan", line: "Comes up first on ChatGPT and Google AI.", badge: "First on AI" },
        { case: "rachel-edionwele", line: "Customers now order in one tap on WhatsApp." },
        { voice: "lisa-recommendation", line: "And he knows exactly how a business gets recommended by AI." },
      ],
    },
  },
  // 2. AI Visibility
  {
    slug: "ai-visibility",
    name: "Found Everywhere",
    card: {
      headline: "Found Everywhere",
      subline: "AI and Google Visibility. Measured.",
      smallLine: "Be the name AI recommends",
      badge: "",
      title: "Found Everywhere: AI Visibility",
      chips: ["Visibility check", "Content AI understands", "Measured every month"],
    },
    whoFor: "Good businesses that do not show up in AI answers.",
    look: "nordic",
    asks: [
      "Who is the best financial advisor near me?",
      "Which business coach should I hire?",
      "Who can help me sell my company?",
      "Which consultant helps small firms grow?",
    ],
    flow: [
      { title: "Free Growth Check", text: "A short conversation with the Webixus AI. You get a personal growth plan." },
      { title: "First call with the founder", text: "You talk to Abdul Haseeb himself. There is no sales team." },
      { title: "We check and we build", text: "We check where AI and Google see you. Then we build the pages they understand." },
      { title: "Measured every month", text: "Every month we check each place again. Nothing goes live without your yes." },
    ],
    engine: {
      title: "What you get",
      text: "Three things we do for you. We do the work. You watch the progress.",
      cards: [
        {
          title: "Where you show up today",
          text: "We check where ChatGPT and Claude and Perplexity and Google see you today. And where they do not.",
          graphic: "answers",
          tone: "blue",
        },
        {
          title: "Pages AI understands",
          text: "We build the content and pages that AI tools and Google can read. Clear answers to the questions your buyers ask.",
          graphic: "pages",
          tone: "pink",
        },
        {
          title: "Measured every month",
          text: "Every month we check each place again so you can see the progress for yourself.",
          graphic: "monthly",
          tone: "sage",
        },
      ],
    },
    venn: {
      title: "Where buyers ask and how we work",
      intro: "Buyers ask AI tools and Google who to hire. We check where you show up then build and measure every month. Hover each circle to see more.",
      parts: [
        { label: "ChatGPT", text: "Buyers ask it who to hire. We check whether your name comes up." },
        { label: "Google", text: "Where many people search. We build pages it understands." },
        { label: "Claude and\nPerplexity", text: "Other AI tools people ask for advice. We check where you show up there too." },
      ],
      pairs: [
        { label: "AI and\nsearch", text: "The same clear pages are made for AI answers and for Google." },
        { label: "AI\nanswers", text: "AI tools read the web to answer who to hire." },
        { label: "Seen\neverywhere", text: "One check shows where you show up today and where you do not." },
      ],
      center: { label: "Your name", text: "The goal: your name comes up wherever buyers ask. We measure the progress every month." },
      steps: ["We check", "We build", "We measure"],
    },
    problem: "When buyers ask ChatGPT who to hire does your name come up?",
    getIntro: "We do the work. You watch the progress.",
    // Plain items without links: the What You Get card lists them as they are
    get: [
      { text: "A check of where AI and Google see you today" },
      { text: "Content and pages that AI and Google understand" },
      { text: "Measurement every month so you see the progress" },
    ],
    // Steps and the split of work stay hidden until they are confirmed (offer.decisions below)
    steps: [],
    youDo: [],
    weDo: [],
    cta: PRIMARY_CTA,
    caseStudies: [],
    start: [],
    offer: {
      seo: { title: "Found Everywhere: AI Visibility | Webixus", ogAlt: "Found Everywhere by Webixus. AI and Google visibility. Measured." },
      heroText: "Show up when people ask ChatGPT or Claude or Perplexity or Google who to hire.",
      problemTitle: "When buyers ask ChatGPT who to hire does your name come up?",
      problemText: "We check where AI and Google see you today. We build the content and pages they understand. We measure it every month. We do the work. You watch the progress.",
      secondaryCta: { label: "See how it works", href: "#offer-cards" },
      decisions: {
        price: "",
        payment: "",
        guarantee: "",
        timeline: "",
        effort: [],
        capacity: "",
        bonuses: [],
        aiCaseStudy: "",
      },
      band: {
        title: "Be the name AI recommends.",
        text: "Get your free personal growth plan in about 3 minutes. Or ask our AI anything about this service right now.",
        reassurance: ["Nothing goes live without your yes", "First call is with the founder with no sales team", "The Free Growth Check is free"],
      },
      faq: [
        ["Who is this for?", "Good businesses that do not show up in AI answers from ChatGPT or Claude or Perplexity or Google."],
        ["What do I get?", "A check of where AI and Google see you today. Content and pages they understand. Measurement every month."],
        ["Do you have proof?", "Yes. Stallyckan i Mark comes up first on ChatGPT and Google AI. You can read their story on our site."],
        ["What do I need to do?", "Very little. We do the work and you watch the progress. Nothing goes live without your yes."],
        ["What does it cost?", "The team will confirm the price on the first call."],
      ],
      proof: "note",
      proofLine: "Stallyckan i Mark comes up first on ChatGPT and Google AI.",
      proofHref: "/case-studies/stallyckan",
      proofCase: "stallyckan",
      proofCards: [
        { case: "stallyckan", line: "Comes up first on ChatGPT and Google AI.", badge: "First on AI" },
        { voice: "lisa-recommendation", line: "And he knows exactly how a business gets recommended by AI." },
        { voice: "stallyckan-written-review", line: "He is good at explaining things and making them simple for me since I do not know much about the web." },
      ],
      botRules: [
        "The free first step is the Free Growth Check: a short conversation with the Webixus AI that gives a personal growth plan. It does not test or measure visibility. The visibility check is part of this service and is not free. Never offer a free visibility check.",
        "Proof you may share: Stallyckan i Mark comes up first on ChatGPT and Google AI. Their story is at /case-studies/stallyckan. Never promise the same result for anyone else.",
        "If asked about a guarantee or about results say no one can guarantee results because no one controls what AI tools or Google show or recommend.",
        "Never promise rankings or citations or recommendations or any number.",
        "If asked about the price or the timeline say the team will confirm it on the first call.",
        "Visibility is measured every month. If asked which tools are used or what a report looks like or who does the work say the team will confirm it on the first call. Never describe a method or a tool or a report.",
      ],
    },
  },
  // 3. AI Conversion Assistant. Status: built for a client and launching soon.
  {
    slug: "booked-in-your-voice",
    name: "Booked in Your Voice",
    card: {
      headline: "Booked in Your Voice",
      subline: "AI Trained on Your Own Work",
      smallLine: "It answers while you take the calls",
      // Set to "Live Demo" only once the demo is live
      badge: "",
      title: "Booked in Your Voice: AI Assistant",
      chips: ["Trained on your work", "Answers you approve", "Guides to a booked call"],
    },
    whoFor: "People with reach and visitors but too few calls.",
    look: "nordic",
    asks: [
      "Do you work with founders like me?",
      "How does working with you start?",
      "Can you help a small firm grow?",
      "What makes your approach different?",
    ],
    demo: {
      tabs: ["Your site", "Your voice", "Your calendar"],
      lead: "An answer in your voice",
      rows: ["Trained on your own work", "Answers you approve", "Book a call"],
      mark: 2,
      hint: "This is what your visitors ask",
    },
    flow: [
      { title: "Free Growth Check", text: "A short conversation with the Webixus AI. You get a personal growth plan." },
      { title: "First call with the founder", text: "You talk to Abdul Haseeb himself. There is no sales team." },
      { title: "We train and you approve", text: "We train the AI on content you already have. You approve every answer before it goes live." },
      { title: "It answers and books", text: "It answers your visitors in your voice and guides them to book a call with you." },
    ],
    engine: {
      title: "What you get",
      text: "An AI on your site trained on your own work. It answers while you take the calls.",
      cards: [
        {
          title: "Trained on your work",
          text: "It learns from content you already have such as posts or pages or talks.",
          graphic: "answers",
          icon: "file",
          tone: "blue",
          art: { items: ["Your posts", "Your pages", "Your talks", "Your answers"], sub: "Your own work", chip: "Learned", center: "Your AI" },
        },
        {
          title: "Answers you approve",
          text: "It answers in your voice. You approve every answer before it goes live.",
          graphic: "chat",
          tone: "pink",
          art: { items: ["Do you work with founders like me?", "How does working with you start?", "What makes you different?"], chip: "You approved", center: "Book a call" },
        },
        {
          title: "Guides to a booked call",
          text: "Every answer can end with a booked call with you.",
          graphic: "monthly",
          icon: "calendar",
          tone: "sage",
          art: { title: "Your calendar", items: ["Monday", "Tuesday", "Wednesday", "Thursday"], counter: "Week" },
        },
      ],
    },
    venn: {
      title: "How it turns visitors into calls",
      intro: "Your work and your voice and your calendar meet in one AI on your site. Hover each circle to see its part.",
      parts: [
        { label: "Your work", text: "The AI is trained on your own work so it knows what you know." },
        { label: "Your voice", text: "It answers in your voice. You approve every answer before it goes live." },
        { label: "Your calendar", text: "It guides visitors to book a call with you." },
      ],
      pairs: [
        { label: "Sounds\nlike you", text: "It learns from your own content so the answers sound like you." },
        { label: "Right\nquestions", text: "Answers about your work point the right people to a call." },
        { label: "Answer\nthen book", text: "Every answer can end with a booked call." },
      ],
      center: { label: "Booked in\nyour voice", text: "It answers while you take the calls." },
      steps: ["We train", "You approve", "They book"],
    },
    problem: "Visitors land on your site. They have questions and they leave.",
    getIntro: "An AI on your site trained on your own work.",
    // Plain items without links: the What You Get card lists them as they are
    get: [
      { text: "An AI trained on your own work" },
      { text: "Answers in your voice that you approve" },
      { text: "It guides visitors to book a call with you" },
    ],
    // Steps stay hidden until they are confirmed; the client's part is offer.decisions.effort below
    steps: [],
    youDo: ["Share content you already have. Approve the answers before they go live."],
    weDo: [],
    cta: PRIMARY_CTA,
    caseStudies: [],
    start: [],
    offer: {
      seo: { title: "Booked in Your Voice: AI Assistant | Webixus", ogAlt: "Booked in Your Voice by Webixus. AI trained on your own work." },
      heroText: "We train an AI on your own work. It answers your visitors in your voice with answers you approve and guides them to book a call.",
      problemTitle: "They have questions and they leave.",
      problemText: "Visitors land on your site and leave with no answer. This answers them in your voice and guides them to book a call. We set it up. You take the calls.",
      secondaryCta: { label: "See how it works", href: "#offer-cards" },
      decisions: {
        price: "",
        payment: "",
        guarantee: "",
        timeline: "",
        effort: ["Share content you already have. Approve the answers before they go live."],
        capacity: "",
        bonuses: [],
        aiCaseStudy: "",
      },
      band: {
        title: "It answers while you take the calls.",
        text: "Get your free personal growth plan in about 3 minutes. Or ask our AI anything about this service right now.",
        reassurance: ["Nothing goes live without your yes", "First call is with the founder with no sales team", "The Free Growth Check is free"],
      },
      faq: [
        ["Who is Booked in Your Voice for?", "People with reach and visitors but too few calls."],
        ["Will it sound like me?", "It is trained on your own work. You approve every answer before anything goes live."],
        ["Is it live now?", "It is built for a client and launching soon."],
        ["What do I need to do?", "Share content you already have such as posts or pages or talks. Approve the answers. Nothing goes live without your yes."],
        ["What does it cost?", "Price and terms are shared on the first call."],
      ],
      proof: "note",
      proofLine: "Built for a client and launching soon. Here is how clients describe working with us.",
      proofCards: [
        { voice: "tabiri-review", line: "Full project documentation before a single line of code." },
        { voice: "artem-recommendation", line: "I was impressed enough by his preparation and expertise and professionalism that I provided a retainer for future work." },
        { case: "stallyckan", line: "Comes up first on ChatGPT and Google AI.", badge: "First on AI" },
      ],
    },
  },
  // 4. Founder led plan
  {
    slug: "growth-blueprint",
    name: "The Growth Blueprint",
    card: {
      headline: "The Growth Blueprint",
      subline: "From Stuck to a Clear Plan",
      smallLine: "Your plan designed before you commit",
      badge: "Founder Led",
      title: "The Growth Blueprint: Founder Led",
      chips: ["Vision", "Friction", "Solution"],
    },
    whoFor: "People who feel stuck and need a clear plan.",
    look: "nordic",
    asks: [
      "Why am I busy but not growing?",
      "Where should my business go next?",
      "What is really in the way?",
      "What should I fix first?",
    ],
    demo: {
      tabs: ["Vision", "Friction", "Solution"],
      lead: "Your Growth Blueprint",
      rows: ["Where you want to go", "What is in the way", "Your clear plan with visuals"],
      mark: 2,
      hint: "This is what you ask yourself",
    },
    flow: [
      { title: "Free Growth Check", text: "A short conversation with the Webixus AI. You get a personal growth plan." },
      { title: "First call with the founder", text: "You talk to Abdul Haseeb himself. There is no sales team." },
      { title: "The walkthrough", text: "We map where you want to go and find what is in the way." },
      { title: "Your plan with visuals", text: "We design your clear growth plan. You see the full plan before you commit." },
    ],
    engine: {
      title: "What you get",
      text: "A walkthrough with our founder in three parts. You see the full plan before you commit.",
      cards: [
        {
          title: "Vision",
          text: "Where you want your business to go and who you want to serve.",
          graphic: "answers",
          icon: "flag",
          tone: "blue",
          art: { items: ["Your clients", "Your offer", "Your goal", "Your growth"], sub: "Where you want to go", chip: "Mapped", center: "Your vision" },
        },
        {
          title: "Friction",
          text: "What is in the way right now. We find it with you.",
          graphic: "monthly",
          icon: "search",
          tone: "pink",
          art: { title: "What is in the way", items: ["Not found", "No answer", "No follow up", "No clear plan"], counter: "" },
        },
        {
          title: "Solution",
          text: "A clear growth plan with visual designs. What to fix first and why.",
          graphic: "pages",
          icon: "map",
          tone: "sage",
          art: { items: ["Your growth plan", "What to fix first", "Visual designs", "Your next steps"], chip: "Clear plan" },
        },
      ],
    },
    venn: {
      title: "Three parts of one walkthrough",
      intro: "In a walkthrough with our founder we look at three things. Hover each circle to see what it covers and where they meet.",
      parts: [
        { label: "Vision", text: "Where you want your business to go." },
        { label: "Friction", text: "What is in the way right now." },
        { label: "Solution", text: "A clear growth plan with visual designs." },
      ],
      pairs: [
        { label: "The gap", text: "The distance between where you are and where you want to be." },
        { label: "The plan", text: "A plan aimed at where you want to go." },
        { label: "First\nsteps", text: "What to fix first and why." },
      ],
      center: { label: "Your Growth\nBlueprint", text: "Your clear plan with visuals. You see the full plan before you commit." },
      steps: ["We map", "We find", "We design"],
    },
    problem: "Busy but not growing?",
    getIntro: "A walkthrough with our founder in three parts.",
    // Plain items without links: the What You Get card lists them as they are
    get: [
      { text: "Vision: where you want to go" },
      { text: "Friction: what is in the way" },
      { text: "Solution: a clear growth plan with visual designs" },
    ],
    // Steps stay hidden until they are confirmed; the client's part is offer.decisions.effort below
    steps: [],
    youDo: ["Join the walkthrough and answer a few honest questions."],
    weDo: ["Prepare the plan and the designs."],
    cta: PRIMARY_CTA,
    caseStudies: [],
    start: [],
    offer: {
      seo: { title: "The Growth Blueprint: Founder Led | Webixus", ogAlt: "The Growth Blueprint by Webixus. From stuck to a clear plan." },
      heroText: "In a walkthrough with our founder we map where you want to go. We find what is in the way. Then we design your clear growth plan with visuals.",
      problemTitle: "Busy but not growing?",
      problemText: "We map where you want to go and find what is in the way. You see the full plan before you commit.",
      secondaryCta: { label: "See how it works", href: "#offer-cards" },
      decisions: {
        price: "",
        payment: "",
        guarantee: "",
        timeline: "",
        effort: ["Join the walkthrough and answer a few honest questions. We prepare the plan and the designs."],
        capacity: "",
        bonuses: [],
        aiCaseStudy: "",
      },
      band: {
        title: "From stuck to a clear plan.",
        text: "Get your free personal growth plan in about 3 minutes. Or ask our AI anything about this service right now.",
        reassurance: ["Nothing goes live without your yes", "First call is with the founder with no sales team", "The Free Growth Check is free"],
      },
      faq: [
        ["Who is The Growth Blueprint for?", "People who feel stuck and need a clear plan."],
        ["What happens in the walkthrough?", "We look at three things. Vision is where you want to go. Friction is what is in the way. Solution is your clear growth plan with visual designs."],
        ["Do I see the plan before I commit?", "Yes. You see the full plan before you commit."],
        ["How is it different from the Free Growth Check?", "The Free Growth Check is a short conversation with the Webixus AI. The Growth Blueprint is a walkthrough with our founder Abdul Haseeb and adds visual designs."],
        ["What does it cost?", "Price and terms are shared on the first call."],
      ],
      proof: "note",
      proofLine: "Artem paid for the blueprint without being asked.",
      proofHref: "/client-voices",
      proofVoice: "lisa-fanny-video",
      proofCards: [
        { voice: "artem-recommendation", line: "I was impressed enough by his preparation and expertise and professionalism that I provided a retainer for future work." },
        { voice: "lisa-recommendation", line: "Abdul is super friendly and very thorough in his work helping businesses be seen online." },
      ],
    },
  },
  // 5. AI tour of the client's website. Status: new.
  {
    slug: "ai-website-tour",
    name: "AI Website Tour",
    card: {
      headline: "AI Website Tour",
      subline: "Every Visitor Sees What Fits Them",
      smallLine: "Your best salesperson on every page",
      badge: "Always On",
      title: "AI Website Tour: Shows What Fits",
      chips: ["Section by section", "Short form first", "Only what fits them"],
    },
    whoFor: "Sites where visitors arrive but do not understand the offer and leave.",
    look: "nordic",
    asks: [
      "What do you offer for someone like me?",
      "Where do I start on this site?",
      "Which offer fits my business?",
      "Can you show me your work?",
    ],
    demo: {
      tabs: ["It asks", "It shows", "It guides"],
      lead: "Only what fits them",
      rows: ["Pages that fit them", "Offers that fit them", "Their next step"],
      mark: 1,
      hint: "This is what your visitors wonder",
    },
    flow: [
      { title: "Free Growth Check", text: "A short conversation with the Webixus AI. You get a personal growth plan." },
      { title: "First call with the founder", text: "You talk to Abdul Haseeb himself. There is no sales team." },
      { title: "We build your tour", text: "Tell us who your visitors are and what you want them to do. We build the tour." },
      { title: "Always on", text: "You approve the tour before it goes live. Then it guides every visitor." },
    ],
    engine: {
      title: "What you get",
      text: "An AI on your website that gives every visitor a tour.",
      cards: [
        {
          title: "Section by section",
          text: "It walks each visitor through your site section by section.",
          graphic: "pages",
          icon: "compass",
          tone: "blue",
          art: { items: ["Home", "Services", "Client stories", "About", "Contact"], chip: "Next section" },
        },
        {
          title: "A short form first",
          text: "Or it asks what they need first and listens.",
          graphic: "chat",
          tone: "pink",
          art: { items: ["I need more of the right clients", "I want to see your work", "Which offer fits me?"], chip: "Shows what fits", center: "See what fits you" },
        },
        {
          title: "Only what fits them",
          text: "Each visitor sees only the pages and offers that fit them.",
          graphic: "answers",
          icon: "map",
          tone: "sage",
          art: { items: ["Services", "Client stories", "Offers", "About"], sub: "A page on your site", chip: "Fits them", center: "Your visitor" },
        },
      ],
    },
    venn: {
      title: "How every visitor sees what fits",
      intro: "Your visitor and your offers meet through an AI guide on every page. Hover each circle to see its part.",
      parts: [
        { label: "Your visitor", text: "They arrive with a question and little time." },
        { label: "Your offers", text: "The pages and offers you already have." },
        { label: "The AI guide", text: "Always on like your best salesperson on every page." },
      ],
      pairs: [
        { label: "Only what\nfits them", text: "Each visitor sees only the pages and offers that fit them." },
        { label: "A short\nform first", text: "It asks what they need first." },
        { label: "Section by\nsection", text: "Or it walks them through your site section by section." },
      ],
      center: { label: "What fits\nthem", text: "Every visitor sees what fits them." },
      steps: ["It asks", "It shows", "It guides"],
    },
    problem: "How many visitors leave your site without understanding what you offer?",
    getIntro: "An AI on your website that gives every visitor a tour.",
    // Plain items without links: the What You Get card lists them as they are
    get: [
      { text: "A tour of your site section by section" },
      { text: "Or a short form first and then only the pages and offers that fit them" },
      { text: "Always on like your best salesperson on every page" },
    ],
    // Steps stay hidden until they are confirmed; the client's part is offer.decisions.effort below
    steps: [],
    youDo: ["Tell us who your visitors are and what you want them to do. Approve the tour before it goes live."],
    weDo: [],
    cta: PRIMARY_CTA,
    caseStudies: [],
    start: [],
    offer: {
      seo: { title: "AI Website Tour: Shows What Fits | Webixus", ogAlt: "AI Website Tour by Webixus. Every visitor sees what fits them." },
      heroText: "Our AI gives each visitor a tour. It walks them through your site section by section or asks what they need and shows only the pages and offers that fit them.",
      problemTitle: "Every visitor sees what fits them.",
      problemText: "How many visitors leave your site without understanding what you offer? This tour is always on like your best salesperson on every page.",
      secondaryCta: { label: "See how it works", href: "#offer-cards" },
      decisions: {
        price: "",
        payment: "",
        guarantee: "",
        timeline: "",
        effort: ["Tell us who your visitors are and what you want them to do. Approve the tour before it goes live."],
        capacity: "",
        bonuses: [],
        aiCaseStudy: "",
      },
      band: {
        title: "Your best salesperson on every page.",
        text: "Get your free personal growth plan in about 3 minutes. Or ask our AI anything about this service right now.",
        reassurance: ["Nothing goes live without your yes", "First call is with the founder with no sales team", "The Free Growth Check is free"],
      },
      faq: [
        ["Who is the AI Website Tour for?", "Sites where visitors arrive but do not understand the offer and leave."],
        ["How does the tour work?", "It walks each visitor through your site section by section. Or it asks what they need with a short form first and then shows only the pages and offers that fit them."],
        ["Can I try it first?", "Yes. Tap Walkthrough at the top of this site and pick a path to see a guided tour in action."],
        ["What do I need to do?", "Tell us who your visitors are and what you want them to do. Approve the tour. Nothing goes live without your yes."],
        ["What does it cost?", "Price and terms are shared on the first call."],
      ],
      proof: "note",
      proofLine: "Try it on this site right now. Tap Walkthrough at the top and pick a path.",
      proofCards: [
        { tour: true, line: "See a guided tour of this website in action." },
        { voice: "tabiri-review", line: "The final site captures exactly who I am and what I do." },
      ],
    },
  },
];

export const getServicePage = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
export const servicePageHref = (s: ServicePageData) => `/services/${s.slug}`;
