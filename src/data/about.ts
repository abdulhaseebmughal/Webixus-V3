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
    "We started with one belief that businesses deserve a team that actually shows up.",
    "Live websites delivered for businesses across 10+ countries and every one on time.",
  ],
};

export const VISION = {
  title: "Our Vision",
  lines: [
    "Make AI simple and useful for businesses of every size.",
    "Through AI and innovation we want to build systems that help brands grow with confidence.",
  ],
};

export const MISSION = {
  title: "Our Mission",
  lines: [
    "Build websites and systems that actually grow businesses.",
    "Not templates. Not guesswork. Real strategy and clean code and delivery that never misses a deadline.",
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
  "Webixus is an AI company and AI production studio. It brings together intelligent technology and creative thinking and digital innovation to help businesses turn ideas into meaningful solutions.",
  "The studio started in 2024 and has delivered 80+ projects for businesses across 10+ countries including Nigeria and Sweden and Ghana and Cameroon and Denmark and Canada and Kenya and the USA and the UK and Pakistan. Every project was delivered on time.",
  "Webixus serves coaches and founders and agencies and growing businesses. It does not take on projects it cannot finish and does not promise what it cannot deliver.",
  "The work process has four steps: Discover and Strategize and Design and Develop and Launch and Scale.",
  "Packages start at $1500 and every quote is based on what the business needs. Timelines depend on size and complexity. A focused landing page can launch in a few weeks.",
  "Every package includes revision rounds and the team stays available after launch for updates and fixes and improvements.",
  "Webixus can review and improve or rebuild an existing website.",
  "To start send a message through the Contact page at /contact or email haseeb@webixus.com. The team replies within one business day.",
];
