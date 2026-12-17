import type { CritterEyes, CritterShape } from "@/components/ui/fuzzy-critter";
import { VOICES } from "@/data/client-voices";
import { HIDDEN_WORK } from "@/lib/case-studies";

/** The client video file, kept with the other client voices */
const videoOf = (id: string) => VOICES.find((v) => v.id === id && v.mediaType === "video")?.mediaUrl;

/**
 * Compact Project Showcase: the template for a project that is shown for what it is. Everything on the page comes
 * from the data below, written from the project's own description; a section with no data (feedback, for one) is left out.
 */
export type ProjectCaseData = {
  slug: string;
  /** Short name for the breadcrumb */
  name: string;
  tag: string;
  title: string;
  heroText: string;
  site: string;
  cover: { src: string; alt: string };
  snapshot: [string, string][];
  challenge: string[];
  approach: string[];
  delivered: { title: string; text: string }[];
  /** Only when the client has actually said something we can quote */
  feedback?: { quote: string; name: string; role: string; photo: string; sourceHref?: string };
  /** The client video and, when there is no written quote, a plain line about it */
  video?: { src?: string; note?: string };
  client: { name: string; role: string; photo?: string; profile?: string };
  /** The service page this project belongs to (the services page when not given) */
  service?: { label: string; href: string };
};

const IMG = "/Offers%20images/web%20solution";
const PORTFOLIO = "/assets/portfolio";
const NEW = "/projects";
const AI = "/Offers%20images/AI%20solution";
// The older AI Solutions page is hidden for now (secondary): these projects point to the services page
const AI_SERVICE = { label: "Our Services", href: "/services" };

export const PROJECT_CASES: Record<string, ProjectCaseData> = {
  "tabiri-augustus": {
    slug: "tabiri-augustus",
    name: "Tabiri Augustus",
    tag: "Brand Portfolio · Ghana",
    title: "Tabiri Augustus: A Personal Brand for an AI Educator.",
    heroText: "A portfolio website that turns the mission and method of Tabiri into a clear path to a free session.",
    site: "https://tabiri-augustus.vercel.app/",
    cover: { src: `${IMG}/Web-development-tabiri-cover-img.jpeg`, alt: "Tabiri Augustus website shown on a laptop and screens" },
    snapshot: [
      ["Client", "Tabiri Augustus · AI Learning Strategist"],
      ["Location", "Ghana"],
      ["Category", "Brand Portfolio"],
      ["Services", "Website Development · UI/UX Design"],
    ],
    challenge: [
      "Tabiri Augustus is an AI learning strategist in Ghana who teaches African students to use AI as a thinking partner ethically practically and powerfully.",
      "His website had to turn that mission into a clear journey for a visitor and end in a simple way to book a free session.",
    ],
    approach: [
      "We built a personal brand website around his work: how his method runs which AI tools he teaches and what his growing community has achieved.",
      "Each part leads to the next and the last step is the one that matters: booking a free session.",
    ],
    delivered: [
      { title: "His three phase system", text: "His method presented as a clear journey a visitor can follow." },
      { title: "The AI tools he teaches", text: "The tools he shows students how to use as a thinking partner." },
      { title: "Community impact", text: "The impact of his growing community shown as part of the story." },
      { title: "A path to book", text: "A simple path to book a free session." },
    ],
    feedback: {
      quote:
        "When Abdul offered to build my portfolio my first instinct was caution. I think before I click. But he answered every question directly and delivered with integrity from start to finish. Full project documentation before a single line of code. Communication was clear at every stage. On time. No shortcuts. The final site captures exactly who I am and what I do. If you need someone who builds with intention Abdul is your person.",
      name: "Tabiri Augustus",
      role: "AI Learning Strategist · UENR Ghana",
      photo: `${IMG}/tabiri.jpg`,
    },
    video: { src: videoOf("tabiri-video") },
    client: {
      name: "Tabiri Augustus",
      role: "AI Learning Strategist",
      photo: `${IMG}/tabiri.jpg`,
      profile: "https://www.linkedin.com/in/tabiri-augustus-064445285/",
    },
  },
  "nneka-akwitti": {
    slug: "nneka-akwitti",
    name: "Nneka Akwitti",
    tag: "Brand Portfolio · Beth Consulting",
    title: "Nneka Akwitti: Beth Consulting.",
    heroText: "A brand website that presents operational expertise with calm clarity and a clear path to a consultation.",
    site: "https://nneka.vercel.app/",
    cover: { src: `${IMG}/nneka-cover-img.png`, alt: "Beth Consulting Limited website shown on a laptop" },
    snapshot: [
      ["Client", "Nneka Akwitti"],
      ["Company", "Beth Consulting Limited"],
      ["Category", "Brand Portfolio"],
      ["Services", "Website Development · UI/UX Design"],
    ],
    challenge: [
      "Beth Consulting Limited helps organisations build clear operational systems that support coordination decision making and sustainable team performance.",
      "Its website had to present that expertise clearly and move visitors from informal curiosity to a booked consultation.",
    ],
    approach: [
      "We built a calm confident brand website around what the company stands on: its framework its services and its core values.",
      "The page order follows the questions a visitor would ask from what the company does to how to book a consultation.",
    ],
    delivered: [
      { title: "The framework", text: "The operational framework of the company laid out clearly." },
      { title: "The services", text: "What Beth Consulting offers and who it is for." },
      { title: "The core values", text: "The principles the work is built on." },
      { title: "A path to a consultation", text: "A clear way from first interest to a booked consultation." },
    ],
    video: { src: videoOf("nneka-video"), note: "Nneka shares her experience of working with Webixus on the Beth Consulting website." },
    client: {
      name: "Nneka Akwitti",
      role: "Beth Consulting Limited",
      photo: `${IMG}/neka.jpg`,
      profile: "https://www.linkedin.com/in/nneka-akwitti/",
    },
  },
  "magdaline-mwihaki": {
    slug: "magdaline-mwihaki",
    name: "Magdaline Mwihaki",
    tag: "Brand Portfolio · Nairobi",
    title: "Magdaline Mwihaki: A Portfolio for a Content Strategist.",
    heroText: "A personal brand website for a content strategist and positioning expert who helps coaches and founders get clients from their content.",
    site: "https://comfy-kitsune-358cf8.netlify.app/",
    cover: { src: `${PORTFOLIO}/p4.jpg`, alt: "Magdaline Mwihaki website built by Webixus" },
    snapshot: [
      ["Client", "Magdaline Mwihaki · Content Strategist and Positioning Expert"],
      ["Location", "Nairobi"],
      ["Category", "Brand Portfolio"],
      ["Website", "Personal brand website"],
    ],
    challenge: [
      "Magdaline Mwihaki is a content strategist in Nairobi. She helps coaches and founders get clients from their content by fixing their message and their positioning and their distribution.",
      "Her website had to make that difference clear at once: she starts with positioning and not with calendars or hooks.",
    ],
    approach: [
      "We built her personal brand website around how she works: the diagnosis first and then the content.",
      "Each part leads to the next from her services to her offers to a simple way to start working together.",
    ],
    delivered: [
      { title: "Her three services", text: "Content strategy and done for you writing and positioning and messaging laid out clearly." },
      { title: "Four ways to work together", text: "Her offers from a monthly retainer to a free newsletter to a course and a one to one strategy session." },
      { title: "Results from her clients", text: "The words of the people she has worked with." },
      { title: "A clear way to talk", text: "A direct path to work with her or to connect on LinkedIn." },
    ],
    client: { name: "Magdaline Mwihaki", role: "Content Strategist and Positioning Expert" },
  },
  "cosmos-imoru": {
    slug: "cosmos-imoru",
    name: "Cosmos Imoru",
    tag: "Brand Portfolio",
    title: "Cosmos Imoru: A Personal Brand for a Growth Strategist.",
    heroText: "A portfolio website for a brand and growth strategist who helps creators and brands build personal brands on LinkedIn that turn reach into results.",
    site: "https://cool-figolla-8776f2.netlify.app/",
    cover: { src: `${PORTFOLIO}/p1.jpg`, alt: "Cosmos Imoru website built by Webixus" },
    snapshot: [
      ["Client", "Cosmos Imoru · Brand and Growth Strategist"],
      ["Category", "Brand Portfolio"],
      ["Focus", "Personal branding on LinkedIn"],
      ["Website", "Personal brand website"],
    ],
    challenge: [
      "Cosmos Imoru is a brand and growth strategist with more than three years in brand strategy and content creation. He helps founders and creators build LinkedIn presences that convert.",
      "His website had to show who he is and how he helps and why people trust him in one clear journey.",
    ],
    approach: [
      "We built his personal brand website around his story and his services and his experience.",
      "The page moves from who he is to how he can help to the feedback of his clients and ends with a simple way to get started.",
    ],
    delivered: [
      { title: "Who he is", text: "His story and his mission told in his own words." },
      { title: "How he can help", text: "LinkedIn ghostwriting and brand strategy and growth consulting and creator mentorship." },
      { title: "Trusted by visionaries", text: "Real feedback from the clients and creators he has worked with." },
      { title: "His journey", text: "His experience and expertise from ghostwriter to brand and growth strategist." },
    ],
    client: { name: "Cosmos Imoru", role: "Brand and Growth Strategist" },
  },
  "olorundare-joy": {
    slug: "olorundare-joy",
    name: "Olorundare Joy",
    tag: "Brand Portfolio",
    title: "Olorundare Joy: A Portfolio for a Virtual Assistant.",
    heroText: "A portfolio website for a customer service representative and administrative virtual assistant who keeps businesses organized and their customers looked after.",
    site: "https://charming-cucurucho-25dfc9.netlify.app/",
    cover: { src: `${PORTFOLIO}/p7.jpg`, alt: "Olorundare Joy website built by Webixus" },
    snapshot: [
      ["Client", "Olorundare Joy · Virtual Assistant and Customer Service"],
      ["Category", "Brand Portfolio"],
      ["Focus", "Customer support and administrative support"],
      ["Website", "Portfolio website"],
    ],
    challenge: [
      "Olorundare Joy is a customer service representative and administrative virtual assistant. She helps businesses deliver great customer experiences while keeping daily operations organized and efficient.",
      "Her website had to show what she does and the work behind it so a business could see at once how she can help.",
    ],
    approach: [
      "We built her portfolio around her core services and her featured projects.",
      "The page moves from who she is to what she does to the tools she uses and ends with a simple way to work together.",
    ],
    delivered: [
      { title: "Core services", text: "Customer support and administrative support and ecommerce support and project and task management." },
      { title: "Featured projects", text: "Her work on email and calendar management and customer support and project management and product listing." },
      { title: "Tools she uses", text: "The tools behind her work from Google Workspace to HubSpot and Shopify." },
      { title: "A way to work together", text: "A clear path for a business to get in touch." },
    ],
    client: { name: "Olorundare Joy", role: "Virtual Assistant and Customer Service" },
  },
  "asongafac-destiny": {
    slug: "asongafac-destiny",
    name: "Asongafac Destiny",
    tag: "Brand Portfolio · Cameroon",
    title: "Asongafac Destiny: A Home for an Entrepreneurial Coach.",
    heroText: "A personal brand website for an entrepreneurial coach and speaker who helps aspiring and stuck founders turn raw ideas into structured profitable businesses.",
    site: "https://asongafac.vercel.app/",
    cover: { src: `${PORTFOLIO}/p2.jpg`, alt: "Asongafac Destiny website built by Webixus" },
    snapshot: [
      ["Client", "Asongafac Destiny · Entrepreneurial Coach and Speaker"],
      ["Location", "Buea · Cameroon"],
      ["Category", "Brand Portfolio"],
      ["Website", "Personal brand website"],
    ],
    challenge: [
      "Asongafac Destiny is an entrepreneurial coach and speaker in Buea Cameroon. He helps aspiring and stuck founders turn ideas into structured and profitable businesses with a framework of fourteen steps.",
      "His website had to explain that framework simply and lead the right founders to book a free call.",
    ],
    approach: [
      "We built his website around the two kinds of founders he helps and the framework he uses to help them.",
      "The page moves from the problem to his method to his results and principles and ends with a clear place to start.",
    ],
    delivered: [
      { title: "Two types of stuck", text: "The two kinds of founders he works with and the way out for each." },
      { title: "A framework of fourteen steps", text: "His method in two stages: build and ship." },
      { title: "Results and principles", text: "His results and the principles he works by." },
      { title: "Ways to work together", text: "Entrepreneurial coaching and business consulting and speaking and workshops with a free call to start." },
    ],
    client: { name: "Asongafac Destiny", role: "Entrepreneurial Coach and Speaker" },
  },
  "chisom-nwankire": {
    slug: "chisom-nwankire",
    name: "Chisom Nwankire",
    tag: "Brand Portfolio",
    title: "Chisom Nwankire: A Portfolio for a Brand Strategist.",
    heroText: "A personal brand website for a brand strategist and social media manager who helps brands and CEOs build visibility and generate revenue through content and strategy.",
    site: "https://chisom-one.vercel.app/",
    cover: { src: `${NEW}/Chisom.webp`, alt: "Chisom Nwankire website built by Webixus" },
    snapshot: [
      ["Client", "Chisom Nwankire · Brand Strategist and Social Media Manager"],
      ["Category", "Brand Portfolio"],
      ["Experience", "More than five years"],
      ["Website", "Personal brand website"],
    ],
    challenge: [
      "Chisom Nwankire is a brand strategist and social media manager. She helps brands and CEOs turn their social media into a tool that brings in revenue.",
      "Her website had to tell her story and present her services and packages clearly and lead visitors to book a call.",
    ],
    approach: [
      "We built her website around her story from confused creator to brand strategist.",
      "Her services and her packages follow and the page ends with the words of her clients and a clear way to book a call.",
    ],
    delivered: [
      { title: "Her story", text: "How she went from confused creator to brand strategist." },
      { title: "Her services", text: "LinkedIn management and ghostwriting and brand strategy and content strategy and brand management." },
      { title: "Flexible packages", text: "Options tailored to the growth stage of each client." },
      { title: "A path to book", text: "A simple way to book a call." },
    ],
    client: { name: "Chisom Nwankire", role: "Brand Strategist and Social Media Manager" },
  },
  "emacleter-glory": {
    slug: "emacleter-glory",
    name: "Emacleter Glory",
    tag: "Brand Portfolio",
    title: "Emacleter Glory: Words Engineered for Growth.",
    heroText: "A personal brand website for a sales writing coach and copywriter who helps founders and digital leaders turn complex ideas into sales systems.",
    site: "https://emacleter-s-word-alchemy.vercel.app/",
    cover: { src: `${NEW}/Emacleter.webp`, alt: "Emacleter Glory website built by Webixus" },
    snapshot: [
      ["Client", "Emacleter Glory Irieguna · Sales Writing Coach and Copywriter"],
      ["Category", "Brand Portfolio"],
      ["Reach", "Clients across five countries"],
      ["Website", "Personal brand website"],
    ],
    challenge: [
      "Emacleter Glory is a sales writing coach and direct response copywriter and non fiction ghostwriter. She helps CEOs and founders turn clarity into sales.",
      "Her website had to feel as precise as her writing and make her services and her process easy to follow.",
    ],
    approach: [
      "We built her website around her expertise and her core principles and the way she works.",
      "The page moves from her services to her principles to her process in three steps and ends with a clear way to start a project.",
    ],
    delivered: [
      { title: "Her expertise", text: "Direct response copywriting and non fiction ghostwriting and digital product coaching." },
      { title: "Core principles", text: "What clients can expect when they work with her." },
      { title: "The protocol", text: "Her process in three steps: a discovery call then strategy and writing then delivery and refinement." },
      { title: "A way to start", text: "A clear path to launch a project or schedule a call." },
    ],
    client: { name: "Emacleter Glory", role: "Sales Writing Coach and Copywriter" },
  },
  "emelie-andersson": {
    slug: "emelie-andersson",
    name: "Emelie Andersson",
    tag: "Brand Portfolio · Sweden",
    title: "Emelie Andersson: A Portfolio in Swedish.",
    heroText: "A personal website in Swedish for a marketing manager and garden engineer in Skåne.",
    site: "https://emelie-andersso.vercel.app/",
    cover: { src: `${NEW}/Emilie.webp`, alt: "Emelie Andersson website built by Webixus" },
    snapshot: [
      ["Client", "Emelie Andersson · Marketing Manager and Garden Engineer"],
      ["Location", "Sjöbo · Skåne · Sweden"],
      ["Category", "Brand Portfolio"],
      ["Language", "Swedish"],
    ],
    challenge: [
      "Emelie Andersson leads marketing at Akvarieleasing Syd. She is a garden engineer from SLU with more than ten years in the field.",
      "Her website had to tell that story from roots to reach and show her experience and her skills in Swedish.",
    ],
    approach: [
      "We built her website around her professional journey from technician to marketing manager.",
      "The page moves from who she is to her experience to her skills and ends with a simple way to get in touch.",
    ],
    delivered: [
      { title: "Her story", text: "From ten years as a technician to marketing manager with her roots in nature." },
      { title: "Her professional journey", text: "Each role and her education laid out clearly." },
      { title: "Her skills", text: "What she can do from marketing to sustainable design." },
      { title: "A way to talk", text: "A simple way to send an email or to connect on LinkedIn." },
    ],
    client: { name: "Emelie Andersson", role: "Marketing Manager and Garden Engineer" },
  },
  "catherine-igwe": {
    slug: "catherine-igwe",
    name: "Catherine Igwe",
    tag: "Brand Portfolio · Nigeria",
    title: "Catherine Igwe: A Portfolio for a Content Specialist.",
    heroText: "A portfolio website for an SEO AEO and GEO content specialist who helps brands grow through strategic search driven content.",
    site: "https://catherine-igwe-portfolio.vercel.app/",
    cover: { src: `${NEW}/Catherine.png`, alt: "Catherine Igwe website built by Webixus" },
    snapshot: [
      ["Client", "Catherine Igwe · Content Strategist"],
      ["Location", "Nigeria"],
      ["Category", "Brand Portfolio"],
      ["Experience", "More than five years"],
    ],
    challenge: [
      "Catherine Igwe is an SEO AEO and GEO content specialist and digital marketer with more than five years of experience across fintech and education and digital business.",
      "Her website had to show her services and her results clearly and lead brands to start a project with her.",
    ],
    approach: [
      "We built her portfolio around her services and her results.",
      "The page moves from what she does to the words of her clients and ends with a clear way to get in touch.",
    ],
    delivered: [
      { title: "Her services", text: "SEO AEO and GEO content writing and content strategy and website copy and more." },
      { title: "Her results", text: "Articles written and keywords ranked shown as part of her story." },
      { title: "Client testimonials", text: "The words of the brands she has worked with." },
      { title: "A way to start", text: "A clear path to start a project." },
    ],
    video: { src: videoOf("catherine-video"), note: "Catherine shares her experience of working with Webixus on her portfolio website." },
    client: { name: "Catherine Igwe", role: "Content Strategist" },
  },
  "paraag-amin": {
    slug: "paraag-amin",
    name: "Paraag Amin",
    tag: "AI Solution · Train On Your Voice",
    title: "Paraag Amin: An AI Assistant in His Own Voice.",
    heroText: "An AI assistant trained on the essays of Paraag answers visitors in his own voice and guides them to the right next step.",
    site: "https://paraagamin.com/",
    cover: { src: `${AI}/parag.jpg`, alt: "Paraag Amin website built by Webixus" },
    snapshot: [
      ["Client", "Paraag Amin · A Life That Fits"],
      ["Category", "AI Solution"],
      ["Solution", "Train On Your Voice"],
      ["Website", "paraagamin.com"],
    ],
    challenge: [
      "Paraag Amin works with business owners on the strategy and the person running it as one system. His website starts from one idea: your business grows when the person running it does.",
      "Visitors arrive with different questions. The website had to answer them in his own words at any hour and guide each one to the right next step.",
    ],
    approach: [
      "We trained an AI assistant on the essays of Paraag so every answer sounds like him.",
      "Visitors start by choosing what brought them there and can ask anything. Paraag still reads every application himself.",
    ],
    delivered: [
      { title: "An assistant in his voice", text: "Answers written by an AI assistant trained on his essays." },
      { title: "Guided first steps", text: "Visitors choose what brought them there and get a fitting answer." },
      { title: "Work together", text: "A clear way to start a conversation with him." },
      { title: "Reading room", text: "His writing on the website for anyone who wants to read more." },
    ],
    client: { name: "Paraag Amin", role: "A Life That Fits" },
    service: AI_SERVICE,
  },
  "team-webixus-ems": {
    slug: "team-webixus-ems",
    name: "Team Webixus EMS",
    tag: "AI Solution · SaaS Product",
    title: "Team Webixus EMS: An AI Driven SaaS Product.",
    heroText: "An AI driven SaaS product for managing teams and daily operations all from one smart dashboard.",
    site: "https://webixus-management-system-frontend.vercel.app/",
    cover: { src: `${AI}/Team.jpg`, alt: "Team Webixus EMS project" },
    snapshot: [
      ["Product", "Team Webixus EMS"],
      ["Category", "AI Solution"],
      ["Solution", "AI Driven SaaS Product (EMS)"],
      ["Access", "Live demo with sign in"],
    ],
    challenge: [
      "Scattered spreadsheets and manual admin slow a team down.",
      "The product had to bring people and data and daily workflows into one smart dashboard that a team actually enjoys using.",
    ],
    approach: [
      "We built an employee management system as a custom AI powered SaaS platform.",
      "It manages employees and tasks and attendance and analytics in one place and installs as an app for quick access and offline support.",
    ],
    delivered: [
      { title: "Employees", text: "Every person on the team in one place." },
      { title: "Tasks", text: "Daily work tracked from one dashboard." },
      { title: "Attendance", text: "Attendance managed without spreadsheets." },
      { title: "Analytics", text: "A clear view of how the team is doing." },
    ],
    client: { name: "Team Webixus", role: "Webixus" },
    service: AI_SERVICE,
  },
};

/* Rachel's page has its own layout (RachelCase), but her story and her guide come from here like every other client. */
export const RACHEL = {
  slug: "rachel-edionwele",
  name: "Rachel Edionwele",
  role: "Founder · Wholesome Bliss Bakery",
  title: "From Invisible to Found Online.",
  site: "https://sweet-haven-bakery-wine.vercel.app/",
  heroText:
    "A bakery founder with real products loyal customers and a name almost nobody outside her circle knew. We built Wholesome Bliss Bakery a complete online home so the right people could finally find her.",
  tag: "Client Story · Ghana",
  challenge: [
    "Rachel baked every morning before the city woke up. Her products were real and her customers loved what she made. But her business only existed inside a circle of people who already knew her name.",
    "If a stranger searches for what you make and your name does not appear then for them you simply do not exist. Talent is not the issue. Visibility is.",
    "Rachel was not invisible because her work was not good enough. She was invisible because nobody knew where to look.",
  ],
  approach: [
    "In Ghana customers order via WhatsApp. So every product page carries a direct order link and ordering takes one tap.",
    "A visitor who wants to buy should never have to ask how: a full catalog a clean checkout and a smooth order flow designed for phones before anything else.",
    "Warm visuals that feel like the bakery itself with structured pages so search engines can find understand and rank it.",
  ],
  delivered: [
    { title: "Ecommerce Store", text: "Full catalog clean checkout smooth order flow. A visitor who wants to buy should never have to ask how." },
    { title: "Mobile First Design", text: "70% of food buyers browse on phones. Every detail was designed for mobile before anything else." },
    { title: "Warm Brand Identity", text: "Visuals that feel like the bakery itself wholesome and inviting before a single word is read." },
    { title: "SEO Foundation", text: "Structured pages and metadata so search engines can find understand and rank the bakery." },
    { title: "Fast Performance", text: "Optimised images and modern architecture. Fast sites keep visitors; slow ones lose them." },
    { title: "WhatsApp Integration", text: "A direct order link on every product page. In Ghana customers order via WhatsApp now in one tap." },
  ],
  quote:
    "From the very beginning Abdul Haseeb demonstrated a clear understanding of my vision and translated it into a clean professional and user friendly website.",
  facts: [
    "Rachel Edionwele is a Skills and Entrepreneurship Advocate and the founder of Wholesome Bliss Bakery in Ghana.",
    "After the website went live she wrote a LinkedIn post about the lesson she learned. It got 136 reactions. That measures reach not orders.",
    "Her lesson in her own words: your business should communicate its value clearly even when you are not physically present to explain it yourself.",
    "In April 2026 she wrote a five star LinkedIn recommendation for Abdul Haseeb saying the experience exceeded her expectations and that she highly recommends him.",
  ],
};

export type CritterLook = { shape: CritterShape; colors: [string, string]; eyes: CritterEyes; eyeColor: string; scale: number; tint: string };

/**
 * The top of the story section on each case study (the beginning, as on the Stallyckan page) and the fluffy guide who
 * lives in it. Every client has a guide of their own: a different shape and colour, and it only talks about that client.
 */
export const CASE_STORIES: Record<string, { title: string; sub: string; need?: string; look: CritterLook }> = {
  "rachel-edionwele": {
    title: "A baker with real products.",
    sub: "And a name almost nobody could find.",
    look: { shape: "heart", colors: ["#e98aab", "#ffd2e0"], eyes: "big", eyeColor: "#0A0A0A", scale: 0.95, tint: "from-[#fde8ef] to-[#fbd6e3]" },
  },
  "tabiri-augustus": {
    title: "An educator with a clear mission.",
    sub: "Teaching students to think with AI.",
    look: { shape: "cube", colors: ["#5d8fe6", "#b6cffb"], eyes: "pills", eyeColor: "#0A0A0A", scale: 0.95, tint: "from-[#e6eefc] to-[#d3e2fa]" },
  },
  "nneka-akwitti": {
    title: "A consultant who builds calm systems.",
    sub: "For teams that need clarity.",
    look: { shape: "egg", colors: ["#9f83de", "#d8cafb"], eyes: "short", eyeColor: "#0A0A0A", scale: 0.92, tint: "from-[#efe9fc] to-[#e0d6f8]" },
  },
  "magdaline-mwihaki": {
    title: "A strategist who starts with positioning.",
    sub: "Not with calendars or hooks.",
    look: { shape: "cloud", colors: ["#efa060", "#ffd9b6"], eyes: "dashes", eyeColor: "#0A0A0A", scale: 1, tint: "from-[#fdeedf] to-[#fbe0c8]" },
  },
  "cosmos-imoru": {
    title: "A strategist who turns reach into results.",
    sub: "On LinkedIn and beyond.",
    look: { shape: "triangle", colors: ["#33ad9d", "#a3e6dc"], eyes: "pills", eyeColor: "#0A0A0A", scale: 1, tint: "from-[#e0f5f2] to-[#cbeee8]" },
  },
  "olorundare-joy": {
    title: "An assistant who keeps businesses running.",
    sub: "And their customers looked after.",
    look: { shape: "bean", colors: ["#e8c043", "#fff0ab"], eyes: "big", eyeColor: "#0A0A0A", scale: 0.85, tint: "from-[#fdf6d8] to-[#fbedb8]" },
  },
  "asongafac-destiny": {
    title: "A coach for founders who feel stuck.",
    sub: "With a framework of fourteen steps.",
    look: { shape: "puff", colors: ["#e8776f", "#ffbfb8"], eyes: "short", eyeColor: "#0A0A0A", scale: 0.88, tint: "from-[#fde6e3] to-[#fad3ce]" },
  },
  "chisom-nwankire": {
    title: "A strategist who makes social media pay.",
    sub: "For brands and CEOs.",
    look: { shape: "flower", colors: ["#d474a8", "#f8c4df"], eyes: "pills", eyeColor: "#0A0A0A", scale: 0.92, tint: "from-[#fbe5f1] to-[#f6d1e5]" },
  },
  "emacleter-glory": {
    title: "A writer who turns clarity into sales.",
    sub: "For founders and digital leaders.",
    look: { shape: "cloud", colors: ["#6f7fd6", "#c0c8f6"], eyes: "big", eyeColor: "#0A0A0A", scale: 1, tint: "from-[#e8ebfc] to-[#d6dcf8]" },
  },
  "emelie-andersson": {
    title: "A garden engineer turned marketer.",
    sub: "With her roots in nature.",
    look: { shape: "flower", colors: ["#74bd95", "#c9eed9"], eyes: "dashes", eyeColor: "#0A0A0A", scale: 0.92, tint: "from-[#e5f5ec] to-[#d2eedd]" },
  },
  "catherine-igwe": {
    title: "A specialist in search driven content.",
    sub: "Across fintech and education.",
    look: { shape: "egg", colors: ["#4b9fcf", "#acdcf4"], eyes: "dashes", eyeColor: "#0A0A0A", scale: 0.92, tint: "from-[#e2f2fb] to-[#cde8f7]" },
  },
  "paraag-amin": {
    title: "A coach who sees the business and the person as one.",
    sub: "Now answering in his own voice at any hour.",
    look: { shape: "triangle", colors: ["#bf976a", "#eed6b6"], eyes: "short", eyeColor: "#0A0A0A", scale: 1, tint: "from-[#f6eee3] to-[#eedfcb]" },
  },
  "team-webixus-ems": {
    title: "A team that outgrew its spreadsheets.",
    sub: "And needed one smart dashboard.",
    need: "What the product had to do.",
    look: { shape: "cube", colors: ["#56606e", "#a9b4c2"], eyes: "pills", eyeColor: "#ffffff", scale: 0.95, tint: "from-[#eceff3] to-[#dde3ea]" },
  },
};

/** What a client's guide knows: the page's own facts and nothing else. Used by /api/critter for scopes like case:tabiri-augustus. */
export function caseFacts(slug: string) {
  if (HIDDEN_WORK.has(slug)) return undefined;
  if (slug === RACHEL.slug) {
    const r = RACHEL;
    return { name: r.name, role: r.role, title: r.title, site: r.site, intro: r.heroText, challenge: r.challenge, approach: r.approach, delivered: r.delivered, quote: r.quote, facts: r.facts };
  }
  const c = PROJECT_CASES[slug];
  if (!c) return undefined;
  return {
    name: c.client.name,
    role: c.feedback?.role ?? c.client.role,
    title: c.title,
    site: c.site,
    intro: c.heroText,
    challenge: c.challenge,
    approach: c.approach,
    delivered: c.delivered,
    quote: c.feedback?.quote,
    facts: [...c.snapshot.map(([k, v]) => `${k}: ${v}`), ...(c.video?.note ? [c.video.note] : [])],
  };
}
