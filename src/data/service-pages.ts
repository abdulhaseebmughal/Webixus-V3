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

/** An offer page: the hero line, the problem under the hero, the closing band and a short FAQ */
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
  /** Extra rules for the AI on this page only */
  botRules?: string[];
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
      seo: { title: "The Chosen System AI Client Acquisition | Webixus", ogAlt: "The Chosen System by Webixus. Found. Trusted. Booked." },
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
      headline: "Easier to Find on AI and Google.",
      subline: "AI and Google Visibility.",
      smallLine: "Easier for AI to understand you.",
      badge: "",
      title: "AI Visibility: Easier to Find",
      chips: ["Where you show up", "Content AI can read", "Your approval first"],
    },
    whoFor: "Businesses with a good service that do not show up when people ask ChatGPT, Claude, Perplexity or Google.",
    problem: "When buyers ask AI tools for a recommendation, another name may come up instead of yours.",
    // Plain items without links: the What You Get card lists them as they are
    get: [
      { text: "A check of where you show up and where you do not" },
      { text: "Content and pages that AI tools and Google can understand" },
      { text: "Work you approve before it goes live" },
    ],
    // Steps and the split of work stay hidden until they are confirmed (offer.decisions below)
    steps: [],
    youDo: [],
    weDo: [],
    cta: PRIMARY_CTA,
    caseStudies: [],
    start: [],
    offer: {
      seo: { title: "AI Visibility: Easier to Find on AI and Google | Webixus", ogAlt: "AI Visibility by Webixus. Easier to Find on AI and Google." },
      heroText: "Make it easier for ChatGPT, Claude, Perplexity and Google to find and understand your business.",
      problemTitle: "AI and Google Visibility",
      problemText: "Nothing goes live without your yes.",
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
        title: "Easier to Find on AI and Google.",
        text: "Start with the Free Growth Check. It is free and has no sales pitch.",
        reassurance: ["Nothing goes live without your yes", "First call is with the founder with no sales team", "The Free Growth Check is free"],
      },
      faq: [
        ["Who is this for?", "Businesses with a good service that do not show up when people ask ChatGPT, Claude, Perplexity or Google."],
        ["What do I need to do?", "Approve the work before it goes live. Nothing goes live without your yes."],
        ["Who will I talk to first?", "You talk to our founder Abdul Haseeb. There is no sales team."],
        ["What is the Free Growth Check?", "A short conversation with the Webixus AI. You get a personal growth plan. It is free and has no sales pitch."],
        ["What does it cost?", "The team will confirm the price on the first call."],
      ],
      proof: "note",
      botRules: [
        "The free first step is the Free Growth Check: a short conversation with the Webixus AI that gives a personal growth plan. It does not test or measure visibility. Never call it a visibility check or a visibility test and never offer a free visibility check.",
        "If asked about a guarantee or about results say no one can guarantee results because no one controls what AI tools or Google show or recommend.",
        "Never promise rankings or citations or recommendations or any number.",
        "If asked about the price or the timeline or when reports arrive say the team will confirm it on the first call.",
        "If asked how visibility is measured or which tools are used or who does the work say the team will confirm it on the first call. Never describe a method or a tool or a report.",
      ],
    },
  },
  {
    slug: "booked-in-your-voice",
    name: "Booked in Your Voice",
    card: {
      headline: "Booked in Your Voice.",
      subline: "AI Trained on Your Own Work",
      smallLine: "It answers. You take the calls.",
      badge: "Trained on Your Work",
      title: "Booked in Your Voice: AI Assistant",
      chips: ["Trained on your work", "Answers you approve", "Booking path"],
    },
    whoFor: "Advisors and coaches and consultants who already get visitors but not enough booked calls.",
    problem: "Visitors have questions. Nobody answers in time so they leave and book with someone else.",
    getIntro: "An AI assistant on your site that learns from your own work and tone.",
    // Plain items without links: the What You Get card lists them as they are
    get: [
      { text: "An AI trained on your own content and tone" },
      { text: "Answers to visitor questions at any hour" },
      { text: "A clear path from first question to a booked call with you" },
    ],
    // Steps stay hidden until they are confirmed; the client's part is offer.decisions.effort below
    steps: [],
    youDo: ["Share content you already have. Approve the answers before they go live."],
    weDo: [],
    cta: PRIMARY_CTA,
    caseStudies: [],
    start: [],
    offer: {
      seo: { title: "Booked in Your Voice: AI Assistant | Webixus", ogAlt: "Booked in Your Voice by Webixus. Booked in Your Voice." },
      heroText: "An AI trained on your own work answers visitors at any hour. The right people book a call with you.",
      problemTitle: "It Answers. You Take the Calls.",
      problemText: "Most visitors leave with an unanswered question. This answers it in your voice and points the right people to a call.",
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
        title: "It answers. You take the calls.",
        text: "Start with the Free Growth Check. It is free and has no sales pitch.",
        reassurance: ["Nothing goes live without your yes", "First call is with the founder with no sales team", "The Free Growth Check is free"],
      },
      faq: [
        ["Who is Booked in Your Voice for?", "Advisors and coaches and consultants who already get visitors but not enough booked calls."],
        ["Will it sound like me?", "It learns from your own content and tone. You read and approve the answers before anything goes live."],
        ["What do I need to do?", "Share content you already have such as posts or pages or talks. Approve the answers. Nothing goes live without your yes."],
        ["Who will I talk to first?", "You talk to our founder Abdul Haseeb. There is no sales team."],
        ["What does it cost?", "Price and terms are shared on the first call."],
      ],
      proof: "note",
    },
  },
  {
    slug: "vision-friction-lift",
    name: "Founder Walkthrough",
    card: {
      headline: "Vision. Friction. Lift.",
      subline: "See Your Plan Before You Commit",
      smallLine: "Stop guessing. Start building.",
      badge: "Founder Led",
      title: "Founder Walkthrough: Your Plan",
      chips: ["Vision", "Friction", "Lift"],
    },
    whoFor: "Advisors and coaches and consultants who feel stuck and want a clear plan before they spend money.",
    problem: "You know you need to grow online. You cannot see the next step so you guess or you wait.",
    getIntro: "A walkthrough with our founder in three parts.",
    // Plain items without links: the What You Get card lists them as they are
    get: [
      { text: "Vision: where you want your business to go" },
      { text: "Friction: what is blocking you right now" },
      { text: "Lift: your plan with visual designs you see before you commit" },
    ],
    // Steps stay hidden until they are confirmed; the client's part is offer.decisions.effort below
    steps: [],
    youDo: ["Join the walkthrough and answer a few honest questions. We prepare the plan and the designs."],
    weDo: ["Prepare the plan and the designs."],
    cta: PRIMARY_CTA,
    caseStudies: [],
    start: [],
    offer: {
      seo: { title: "Founder Walkthrough: Your Plan | Webixus", ogAlt: "Founder Walkthrough by Webixus. Vision. Friction. Lift." },
      heroText: "A walkthrough with our founder. See your growth plan and visual designs before you spend on a build.",
      problemTitle: "See Your Plan Before You Commit",
      problemText: "Most people pay for a build before they know what they need. Here you see the plan first.",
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
        title: "See your plan before you commit.",
        text: "Start with the Free Growth Check. It is free and has no sales pitch.",
        reassurance: ["Nothing goes live without your yes", "First call is with the founder with no sales team", "The Free Growth Check is free"],
      },
      faq: [
        ["Who is the Founder Walkthrough for?", "Advisors and coaches and consultants who feel stuck and want a clear plan before they spend money."],
        ["What happens in the walkthrough?", "We look at three things. Vision is where you want to go. Friction is what is in the way. Lift is your plan with visual designs you can see before you commit."],
        ["How is it different from the Free Growth Check?", "The Free Growth Check uses the same three steps with the Webixus AI. The walkthrough goes deeper with our founder Abdul Haseeb and adds visual designs."],
        ["Who will I talk to?", "You talk to our founder Abdul Haseeb. There is no sales team."],
        ["What does it cost?", "Price and terms are shared on the first call."],
      ],
      proof: "note",
    },
  },
  {
    slug: "guided-walkthrough",
    name: "Guided Walkthrough",
    card: {
      headline: "Every Visitor. Guided.",
      subline: "Your Site Tailored to Each Visitor",
      smallLine: "One button. No more wandering.",
      badge: "Try It Live",
      title: "Guided Walkthrough for Your Site",
      chips: ["This page", "Whole site"],
    },
    whoFor: "Advisors and coaches and consultants whose visitors arrive but leave before they find what fits them.",
    problem: "Visitors land. They get lost and leave before they see what fits them.",
    getIntro: "A guide button on your site with two paths.",
    // Plain items without links: the What You Get card lists them as they are
    get: [
      { text: "This page: a guided tour of the page they are on. Then it suggests the next page that fits them." },
      { text: "Whole site: three quick taps on who they are and what they want. Then a personal tour across your site." },
      { text: "Visitors save time because they only see what is relevant to them" },
    ],
    // Steps stay hidden until they are confirmed; the client's part is offer.decisions.effort below
    steps: [],
    youDo: ["Tell us who your visitors are and what you want them to do. Approve the tour before it goes live."],
    weDo: [],
    cta: PRIMARY_CTA,
    caseStudies: [],
    start: [],
    offer: {
      seo: { title: "Guided Walkthrough for Your Site | Webixus", ogAlt: "Guided Walkthrough by Webixus. Every Visitor. Guided." },
      heroText: "One button guides each visitor to the pages that fit them. Try it on this site right now.",
      problemTitle: "Your Site Tailored to Each Visitor",
      problemText: "Most visitors leave before they find what fits them. This guide shows them the way in a few taps.",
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
        title: "Every visitor. Guided.",
        text: "Start with the Free Growth Check. It is free and has no sales pitch.",
        reassurance: ["Nothing goes live without your yes", "First call is with the founder with no sales team", "The Free Growth Check is free"],
      },
      faq: [
        ["Who is the Guided Walkthrough for?", "Advisors and coaches and consultants whose visitors arrive but leave before they find what fits them."],
        ["Can I try it first?", "Yes. Tap Walkthrough at the top of this site and pick a path. It is the same kind of guide we build for you."],
        ["Does it use AI?", "No. It works the same way every time so every visitor gets a clear and fast tour."],
        ["What do I need to do?", "Tell us who your visitors are and what you want them to do. Approve the tour. Nothing goes live without your yes."],
        ["What does it cost?", "Price and terms are shared on the first call."],
      ],
      proof: "note",
    },
  },
];

export const getServicePage = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
export const servicePageHref = (s: ServicePageData) => `/services/${s.slug}`;
