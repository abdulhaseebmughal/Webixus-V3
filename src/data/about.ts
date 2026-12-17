/**
 * Everything the About page says about the studio. The page sections and the About bot
 * (src/app/api/critter/route.ts, scope "about") both read from here, so they never disagree.
 * Visible copy follows the site rule: no commas, dashes, quotation marks or exclamation marks.
 */

export const STATS = [
  { value: "10+", label: "Countries" },
  { value: "80+", label: "Projects" },
  { value: "2024", label: "Since" },
] as const;

/**
 * The About page answers the questions a visitor brings, one by one, in this order. q is how the visitor would ask it
 * (the chapter strip under the hero), label is the chapter name (the pill on each section), id is the section anchor.
 */
export const CHAPTERS = [
  { n: "01", id: "who", label: "Who we are", q: "Who is Webixus?" },
  { n: "02", id: "why", label: "Why we exist", q: "Why do you exist?" },
  { n: "03", id: "what", label: "What we do", q: "What do you do?" },
  { n: "04", id: "how-we-work", label: "How we work", q: "How does it work?" },
  { n: "05", id: "team", label: "The people", q: "Who will I work with?" },
  { n: "06", id: "proof", label: "What clients say", q: "Does it work?" },
  { n: "07", id: "next-step", label: "Your next step", q: "What do I do next?" },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]["id"];

/** Chapter 01: the four facts beside "who we are". Confirmed facts only */
export const WHO_FACTS = [
  { label: "Founded", big: "2024", text: "With AI at the core. Built for people who work for themselves." },
  { label: "First call", big: "Founder", text: "Your first call is with Abdul Haseeb. There is no sales team." },
  { label: "Your control", big: "Your yes", text: "Nothing goes live without it. You approve every part." },
  { label: "Reply time", big: "1 day", text: "We reply to every message within one business day." },
] as const;

export const WHO = {
  title: "Who We Are",
  lines: [
    "We started in 2024 with one belief. People who work for themselves deserve a team that actually shows up.",
    "Today we are the AI company for people who work for themselves with 80+ projects delivered across 10+ countries and every one on time.",
  ],
};

export const VISION = {
  title: "Our Vision",
  lines: [
    "Make AI simple and useful for every expert and business owner.",
    "A future where your knowledge works for you around the clock and the right clients find you first.",
  ],
};

export const MISSION = {
  title: "Our Mission",
  lines: [
    "Build the AI that gets people who work for themselves found and trusted and booked.",
    "Not templates. Not guesswork. A clear plan first and then work you approve before it goes live.",
  ],
};

/** Real LinkedIn logo, shown on the back of each team card */
export const LINKEDIN_LOGO = "/our%20team/LinkedIn-Logo.wine.png";

export const TEAM = [
  {
    name: "Abdul Haseeb Mughal",
    role: "Founder and CEO",
    photo: "/our%20team/haseeb.jpg",
    linkedin: "https://www.linkedin.com/in/abdul-haseeb-webixus/",
    text: "Leads the vision and direction of WEBIXUS and keeps every project on track from first idea to launch.",
    tags: ["Vision", "Strategy", "AI"],
    band: "#8bc43d",
  },
  {
    name: "M Faiz Khan",
    role: "Software Developer",
    photo: "/our%20team/faiz.jpg",
    linkedin: "https://www.linkedin.com/in/faiz-khan-webixus/",
    text: "Builds the software and systems behind our products with a focus on clean and reliable code.",
    tags: ["Software", "Systems", "Code"],
    band: "#0e7c5a",
  },
  {
    name: "Ayesha Mughal",
    role: "Brand Designer",
    photo: "/our%20team/Ayesha.png",
    linkedin: "https://www.linkedin.com/in/ayeshamughal-design/",
    text: "Shapes brand identities that look sharp and feel consistent across every touchpoint.",
    tags: ["Branding", "Identity", "Design"],
    band: "#4d6b3a",
  },
  {
    name: "Jenny Makki",
    role: "Web Developer",
    photo: "/our%20team/jenny.jpg",
    linkedin: "https://www.linkedin.com/in/jenny-makki-197614210/",
    text: "Turns designs into fast and responsive websites that work smoothly on every device.",
    tags: ["Web", "Frontend", "Speed"],
    band: "#17382c",
  },
] as const;

/**
 * Extra facts for the About bot only. Taken from the About page and the site FAQ. Confirmed facts only: no price,
 * no timeline and no guarantee. Those are shared on the first call with the founder.
 */
export const BOT_FACTS = [
  "Webixus is the AI company for people who work for themselves: consultants and coaches and founders and advisors and every expert who runs their work alone. We map where they want to go and build the AI that gets them found on Google and ChatGPT and answers their visitors in their voice and books the right clients.",
  "The studio started in 2024 and has delivered 80+ projects for businesses across 10+ countries including Nigeria and Sweden and Ghana and Cameroon and Denmark and Canada and Kenya and the USA and the UK.",
  "The five services: Found Everywhere (/services/ai-visibility) helps people show up when others ask AI and Google who to hire. Booked in Your Voice (/services/booked-in-your-voice) is an AI trained on their own work that answers visitors in their voice and guides them to book a call. It is built for a client and launching soon. AI Website Tour (/services/ai-website-tour) guides every visitor through their site. The Growth Blueprint (/services/growth-blueprint) is a walkthrough with the founder that ends with a clear growth plan. Found Trusted Booked (/services/found-trusted-booked) is the full system and comes as the 2027 Edition.",
  "How we work in four steps: the Free Growth Check (a short conversation with the Webixus AI that gives a personal growth plan in about 3 minutes) then a first call with the founder Abdul Haseeb (there is no sales team) then we build then the client approves. Nothing goes live without their yes.",
  "Proof on the About page: Stallyckan i Mark comes up first on ChatGPT and Google AI and Webixus has been its Official Digital Partner since July 2025. The page also quotes clients word for word: Jeanette Kobilsek of Stallyckan i Mark and Artem Solomakin of SWAGG Consulting and Lisa Sjöström and Tabiri Augustus. More at /case-studies and /client-voices.",
  "The next step depends on the visitor. Not sure where to start: the Free Growth Check. A clear plan with a real person: The Growth Blueprint. Recommended by AI and Google: Found Everywhere. A website that answers and books: Booked in Your Voice or AI Website Tour. Proof first: /case-studies. Talk to a person: /contact or haseeb@webixus.com.",
  "Price and timeline depend on what each business needs and are shared on the first call with the founder before any work starts. The Free Growth Check costs nothing. Never say a price or a timeline.",
  "To start take the Free Growth Check or write on the Contact page at /contact or email haseeb@webixus.com. The team replies within one business day.",
];
