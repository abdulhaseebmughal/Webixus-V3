/**
 * The five Webixus services: every line on the service cards (/services) and the detail pages
 * (/services/[slug]) comes from here. ServiceCard and ServicePage only handle the layout.
 *
 * Anything marked [TO CONFIRM] is a visible placeholder on purpose: replace it with the real
 * value once it is confirmed. Never fill it with made up numbers, prices or results.
 *
 * The main offer page (chosen-system) works differently: it has an `offer` block whose decisions are
 * empty strings until they are confirmed, and an empty decision is never shown on the page or said by
 * its AI. Fill a decision there and it appears.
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

/** The main offer page: the hero line, the problem under the hero, the closing band and a short FAQ */
export type OfferPage = {
  heroText: string;
  problemTitle: string;
  problemText: string;
  secondaryCta: ServiceCta;
  decisions: OfferDecisions;
  band: { title: string; text: string; reassurance: string[] };
  /** Only answers that are confirmed */
  faq: [question: string, answer: string][];
};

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
};

/** The trust line used on every service page */
export const TRUST_LINE = "Nothing goes live without your yes.";

/** Same on every card */
export const CARD_PILL = "See how it works ↓";

/** The main button of the offer page */
export const PRIMARY_CTA: ServiceCta = { label: "Start your Free Growth Check", action: "growth-check" };

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: "chosen-system",
    name: "The Chosen System",
    card: {
      headline: "Found. Trusted. Booked.",
      subline: "Found by AI. Booked in Your Voice.",
      smallLine: "Less chasing. Easier converting.",
      badge: "2027 Edition",
      title: "AI Client Acquisition System",
      chips: ["AI Visibility", "Booked in Your Voice", "Guided Walkthrough"],
    },
    whoFor:
      "Advisors and coaches and consultants and other high ticket businesses who want the full system. Get found. Earn trust. Book calls.",
    problem:
      "You are good at what you do. If AI tools and Google do not recommend you yet, visitors never get the chance to book.",
    getIntro: "Three of our services working together as one system.",
    get: [
      { title: "AI Visibility", text: "Get found on ChatGPT Claude Perplexity and Google.", href: "/services/ai-visibility" },
      { title: "Booked in Your Voice", text: "An AI trained on your work that turns visitors into calls.", href: "/services/booked-in-your-voice" },
      { title: "The Guided Walkthrough", text: "A button that guides every visitor.", href: "/services/guided-walkthrough" },
    ],
    // Steps and the split of work live in offer.decisions below (D7 and D8)
    steps: [],
    youDo: [],
    weDo: [],
    cta: PRIMARY_CTA,
    caseStudies: [],
    start: [],
    offer: {
      heroText: "Found by AI and Google. Trusted by visitors. Calls booked in your voice.",
      problemTitle: "You are good at what you do.",
      problemText: "If AI tools and Google do not recommend you yet, visitors never get the chance to book.",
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
        title: "Get found. Earn trust. Book calls.",
        text: "Start with the Free Growth Check. It is free and has no sales pitch.",
        reassurance: ["Nothing goes live without your yes", "First call is with the founder with no sales team", "The Free Growth Check is free"],
      },
      faq: [
        ["Who is The Chosen System for?", "Advisors and coaches and consultants and other high ticket businesses who want the full system. Get found. Earn trust. Book calls."],
        ["What do I need to do?", "Approve the work before it goes live. Nothing goes live without your yes."],
        ["Who will I talk to first?", "You talk to our founder Abdul Haseeb. There is no sales team."],
        ["What is the Free Growth Check?", "A short conversation with the Webixus AI. You get a personal growth plan. It is free and has no sales pitch."],
        ["What does it cost?", "Price and terms are shared on the first call."],
      ],
    },
  },
  {
    slug: "ai-visibility",
    name: "AI Visibility",
    card: {
      headline: "Found Everywhere.",
      subline: "AI and Google Visibility. Measured.",
      smallLine: "Be the name AI recommends.",
      badge: "Free Check [TO CONFIRM]",
      title: "AI Visibility: Found Everywhere",
      chips: ["Visibility check", "Content AI can read", "Monthly measurement"],
    },
    whoFor: "Businesses with a good service that do not show up when people ask ChatGPT Claude Perplexity or Google.",
    problem: "When buyers ask AI tools for a recommendation another name comes up. Not yours.",
    get: [
      { text: "A visibility check: where you show up today and where you do not" },
      { text: "Content and pages that AI tools and Google can understand" },
      { text: "Measurement every month" },
    ],
    steps: [],
    stepsNote: "Steps and timeline [TO CONFIRM: when the first report arrives]",
    youDo: ["[TO CONFIRM]"],
    weDo: ["[TO CONFIRM]"],
    cta: { label: "Get your free visibility check", href: "/contact" },
    caseStudies: [],
    start: [
      "Price [TO CONFIRM]",
      "Whether the check is free [TO CONFIRM]",
      "How it is measured [TO CONFIRM]",
      "When reports arrive [TO CONFIRM]",
    ],
  },
  {
    slug: "booked-in-your-voice",
    name: "Booked in Your Voice",
    card: {
      headline: "Booked in Your Voice.",
      subline: "AI Trained on Your Own Work",
      smallLine: "It answers. You take the calls.",
      badge: "Live Demo",
      title: "Booked in Your Voice: AI Assistant",
      chips: ["Trained on your work", "Answers you approve", "Booking path"],
    },
    whoFor: "People who already have reach and visitors but not enough booked calls.",
    problem: "Visitors have questions. They do not get answers in time and they leave.",
    get: [
      { text: "An AI trained on your own work and material" },
      { text: "Answers you approve before they go live" },
      { text: "A clear booking path from question to call" },
    ],
    steps: [],
    stepsNote: "Steps and setup time [TO CONFIRM]",
    youDo: ["Share your material [TO CONFIRM how much]", "Approve the answers"],
    weDo: ["[TO CONFIRM]"],
    cta: { label: "See the live demo", href: "/contact" },
    caseStudies: [],
    start: ["Price [TO CONFIRM]", "Training material needed [TO CONFIRM]", "Setup time [TO CONFIRM]"],
  },
  {
    slug: "vision-friction-lift",
    name: "Vision. Friction. Lift.",
    card: {
      headline: "Vision. Friction. Lift.",
      subline: "See Your Plan Before You Commit",
      smallLine: "Stop guessing. Start building.",
      badge: "Founder Led",
      title: "Founder Walkthrough: Your Plan",
      chips: ["Vision", "Friction", "Lift"],
    },
    whoFor: "People who need a clear digital growth plan or who feel stuck and do not know where to start.",
    problem: "You know you need to grow online but you cannot see the next step.",
    getIntro: "A walkthrough with our founder in three parts.",
    get: [
      { title: "Vision", text: "What you want" },
      { title: "Friction", text: "What is blocking you" },
      { title: "Lift", text: "Your plan with visual designs before you commit" },
    ],
    steps: [],
    stepsNote: "Number of sessions and hours [TO CONFIRM]",
    youDo: ["Join the walkthrough [TO CONFIRM anything else]"],
    weDo: ["[TO CONFIRM]"],
    cta: { label: "Book your walkthrough", href: "/contact" },
    caseStudies: [],
    start: ["Paid or free [TO CONFIRM]", "Hours [TO CONFIRM]", "What you take away [TO CONFIRM]"],
  },
  {
    slug: "guided-walkthrough",
    name: "The Guided Walkthrough",
    card: {
      headline: "Every Visitor. Guided.",
      subline: "Your Site Tailored to Each Visitor",
      smallLine: "One button. No more wandering.",
      badge: "Try It Live [TO CONFIRM]",
      title: "Guided Walkthrough for Your Site",
      chips: ["This page", "Whole site"],
    },
    whoFor: "Sites where visitors arrive but do not look around or find what they need.",
    problem: "Visitors land. They get lost and leave before they see what fits them.",
    getIntro: "A trained AI button on your site with two paths.",
    get: [
      { title: "This page", text: "A guided walkthrough of the page they are on" },
      {
        title: "Whole site",
        text: "A short form asks why they came (their vision) and what is in the way (their friction). Then it shows the pages and solutions on your site that fit them",
      },
    ],
    getNote: "Why it helps: visitors save time because they only see what is relevant to them.",
    steps: [],
    stepsNote: "Install steps and time [TO CONFIRM]",
    youDo: ["[TO CONFIRM]"],
    weDo: ["[TO CONFIRM]"],
    cta: { label: "Try it on this site", action: "walkthrough" },
    caseStudies: [],
    start: ["Price [TO CONFIRM]", "Install time [TO CONFIRM]", "Supported platforms [TO CONFIRM]"],
  },
];

export const getServicePage = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
export const servicePageHref = (s: ServicePageData) => `/services/${s.slug}`;
