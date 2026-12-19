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
 * The About page shows only facts Abdul has confirmed. A value of null stays hidden on the page until he confirms it
 * (see the About list in docs/to-share.md). Fill it in and it shows, nothing else to change.
 */

/** The thin dark strip under the hero: numbers only */
export const PROOF_STRIP: { value: string | null; label: string }[] = [
  { value: "80+", label: "Projects delivered" },
  { value: null, label: "Countries served" }, // 8 or 10+? One real number for the site and the banner and the profile
  { value: "2024", label: "Building since" },
  { value: null, label: "Meta certified" }, // the certificate name, or leave hidden
];

/** The founder section: photo on the left and his own words on the right */
export const FOUNDER = {
  label: "A note from the founder",
  heading: "People Who Work for Themselves Deserve a Team That Shows Up.",
  lines: [
    "Big companies have whole teams for their website and their marketing and their sales. If you work for yourself you do all of it alone on top of the real work.",
    "I started Webixus in 2024 to be that team. We use AI to get you found and answer your visitors in your voice and book the calls while you do what you are good at.",
    "When you write to us you talk to me. Not a sales team.",
  ],
  /** One true sentence about why Abdul started Webixus: a moment or a client, not a slogan */
  story: null as string | null,
  /** Proof lines next to his words, each one something a visitor can check (projects, a certificate, public reviews) */
  proofs: [null, null, null] as (string | null)[],
  name: "Abdul Haseeb Mughal",
  role: "Founder and CEO",
  /** Square headshot for the small round pictures (the steps, the last section, the team) */
  photo: "/our%20team/haseeb.jpg",
  /** The large standing portrait in the founder section (3:4) */
  portrait: "/our%20team/haseeb-portrait.webp",
  linkedin: "https://www.linkedin.com/in/abdul-haseeb-webixus/",
};

/**
 * The featured case in the About results. result stays hidden until Abdul has checked it himself: write exactly what
 * was achieved and when it was checked, for example Named by ChatGPT when asked about [topic]. Checked on [date].
 */
export const FEATURED_CASE = {
  client: "Stallyckan i Mark",
  line: "Official Digital Partner since July 2025. A long term partnership and not a one time project.",
  result: null as string | null,
};

/** How we work: the same four steps as the service pages. The last one is the strongest trust line, so it is marked */
export const WORK_STEPS: { title: string; text: string; mark?: string }[] = [
  { title: "Free Growth Check", text: "In about 3 minutes you see where you want to go and what is in the way." },
  { title: "First Call", text: "A call with Abdul. Together you choose what fits you." },
  { title: "We Build", text: "We build the AI that gets you found and answers in your voice and books the right clients." },
  { title: "You Approve", mark: "Nothing goes live without your yes.", text: "Then it works for you while you take the calls." },
];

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
    photo: "/our%20team/haseeb-team.webp",
    linkedin: "https://www.linkedin.com/in/abdul-haseeb-webixus/",
    text: "Leads the vision and direction of WEBIXUS and keeps every project on track from first idea to launch.",
    tags: ["Vision", "Strategy", "AI"],
    band: "#8bc43d",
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
  {
    name: "M Faiz Khan",
    role: "Software Developer",
    photo: "/our%20team/faiz-team.webp",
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
  "Proof on the About page: Webixus has been the Official Digital Partner of Stallyckan i Mark since July 2025. A long term partnership and not a one time project. The page also quotes clients word for word: Jeanette Kobilsek of Stallyckan i Mark and Artem Solomakin of SWAGG Consulting and Lisa Sjöström and Tabiri Augustus. More at /case-studies and /client-voices.",
  "The next step depends on the visitor. Not sure where to start: the Free Growth Check. A clear plan with a real person: The Growth Blueprint. Recommended by AI and Google: Found Everywhere. A website that answers and books: Booked in Your Voice or AI Website Tour. Proof first: /case-studies. Talk to a person: /contact or haseeb@webixus.com. The first call is with Abdul.",
  "Price and timeline depend on what each business needs and are shared on the first call with the founder before any work starts. The Free Growth Check costs nothing. Never say a price or a timeline.",
  "To start take the Free Growth Check or write on the Contact page at /contact or email haseeb@webixus.com. The team replies within one business day.",
];
