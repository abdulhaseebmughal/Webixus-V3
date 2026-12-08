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

export const WHO = {
  title: "Who We Are",
  lines: [
    "We started in 2024 with one belief. Businesses deserve a team that actually shows up.",
    "Today we are an AI company and AI production studio with 80+ projects delivered across 10+ countries and every one on time.",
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
    "Build AI systems and content and websites that actually grow businesses.",
    "Not templates. Not guesswork. Real strategy and clean builds and delivery that never misses a deadline.",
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

/** Extra facts for the About bot only. Taken from the About page and its FAQ. */
export const BOT_FACTS = [
  "Webixus is an AI company and AI production studio. It builds AI assistants trained on a client's own knowledge and tone, AI driven SaaS products, CRM and lead funnels, video and content, websites and brands. Its four solution areas are AI Solutions, Content Solutions, Web Solutions and Brand & Marketing.",
  "The studio started in 2024 and has delivered 80+ projects for businesses across 10+ countries including Nigeria and Sweden and Ghana and Cameroon and Denmark and Canada and Kenya and the USA and the UK and Pakistan. Every project was delivered on time.",
  "Webixus serves coaches, advisors, founders and growing businesses. It does not take on projects it cannot finish and does not promise what it cannot deliver.",
  "The work process has four steps: Discover, Strategize, Design & Develop, and Launch & Scale.",
  "Plans on the Services page start at $3500 (Foundational) and $5500 (Standard). A one to one Founder Consulting Call costs $99. Every quote is based on what the business needs. The easiest first step is a free growth check on the Contact page.",
  "Timelines depend on size and complexity. A focused website or AI assistant can go live in a few weeks. Larger platforms take longer.",
  "Every package includes revision rounds and the team stays available after launch for updates and fixes and improvements.",
  "Webixus can review and improve or rebuild an existing website.",
  "To start book a free growth check on the Contact page at /contact or email haseeb@webixus.com. The team replies within one business day with clear next steps.",
];
