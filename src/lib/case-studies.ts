/** Case study pages, in the order used by the previous / next links. */
export type CaseStudyMeta = {
  slug: string;
  name: string;
  hero: { title: string; text: string };
  /** Picture for the case studies index (4:3) and what kind of project it was */
  cover: string;
  kind: string;
};

/**
 * Work that is kept in the code but not shown anywhere on the live site until it is asked for again: no page, no
 * listing card, no previous or next link and no chat guide. To bring one back remove its slug here.
 */
export const HIDDEN_WORK = new Set(["paraag-amin"]);

/** The projects shown with the compact project template: the same words as their own page heroes. */
const PROJECT_PAGES: CaseStudyMeta[] = [
  ["magdaline-mwihaki", "Magdaline Mwihaki", "Magdaline Mwihaki: A Portfolio for a Content Strategist.", "A personal brand website for a content strategist and positioning expert who helps coaches and founders get clients from their content.", "/assets/portfolio/p4.jpg", "Brand Portfolio"],
  ["cosmos-imoru", "Cosmos Imoru", "Cosmos Imoru: A Personal Brand for a Growth Strategist.", "A portfolio website for a brand and growth strategist who helps creators and brands build personal brands on LinkedIn that turn reach into results.", "/assets/portfolio/p1.jpg", "Brand Portfolio"],
  ["olorundare-joy", "Olorundare Joy", "Olorundare Joy: A Portfolio for a Virtual Assistant.", "A portfolio website for a customer service representative and administrative virtual assistant who keeps businesses organized and their customers looked after.", "/assets/portfolio/p7.jpg", "Brand Portfolio"],
  ["asongafac-destiny", "Asongafac Destiny", "Asongafac Destiny: A Home for an Entrepreneurial Coach.", "A personal brand website for an entrepreneurial coach and speaker who helps aspiring and stuck founders turn raw ideas into structured profitable businesses.", "/assets/portfolio/p2.jpg", "Brand Portfolio"],
  ["chisom-nwankire", "Chisom Nwankire", "Chisom Nwankire: A Portfolio for a Brand Strategist.", "A personal brand website for a brand strategist and social media manager who helps brands and CEOs build visibility and generate revenue through content and strategy.", "/projects/Chisom.webp", "Brand Portfolio"],
  ["emacleter-glory", "Emacleter Glory", "Emacleter Glory: Words Engineered for Growth.", "A personal brand website for a sales writing coach and copywriter who helps founders and digital leaders turn complex ideas into sales systems.", "/projects/Emacleter.webp", "Brand Portfolio"],
  ["emelie-andersson", "Emelie Andersson", "Emelie Andersson: A Portfolio in Swedish.", "A personal website in Swedish for a marketing manager and garden engineer in Skåne.", "/projects/Emilie.webp", "Brand Portfolio"],
  ["catherine-igwe", "Catherine Igwe", "Catherine Igwe: A Portfolio for a Content Specialist.", "A portfolio website for an SEO AEO and GEO content specialist who helps brands grow through strategic search driven content.", "/projects/Catherine.png", "Brand Portfolio"],
  ["paraag-amin", "Paraag Amin", "Paraag Amin: An AI Assistant in His Own Voice.", "An AI assistant trained on the essays of Paraag answers visitors in his own voice and guides them to the right next step.", "/Offers%20images/AI%20solution/parag.jpg", "AI Solution"],
  ["team-webixus-ems", "Team Webixus EMS", "Team Webixus EMS: An AI Driven SaaS Product.", "An AI driven SaaS product for managing teams and daily operations all from one smart dashboard.", "/Offers%20images/AI%20solution/Team.jpg", "AI Solution"],
]
  .map(([slug, name, title, text, cover, kind]) => ({ slug, name, hero: { title, text }, cover, kind }))
  .filter((c) => !HIDDEN_WORK.has(c.slug));

export const CASE_STUDIES: CaseStudyMeta[] = [
  {
    slug: "stallyckan",
    name: "Stallyckan i Mark",
    hero: {
      title: "Stallyckan i Mark: A Founding Partnership.",
      text: "How one sentence from a therapeutic farm in Sweden changed the direction of Team Webixus.",
    },
    cover: "/Offers%20images/web%20solution/stallyckan-cover.jpg",
    kind: "Business Website",
  },
  {
    slug: "rachel-edionwele",
    name: "Rachel Edionwele",
    hero: {
      title: "From Invisible to Found Online.",
      text: "How a bakery founder in Ghana turned real talent into a business people can find trust and order from.",
    },
    cover: "/Offers%20images/web%20solution/rech.jpeg",
    kind: "Business Website",
  },
  {
    slug: "tabiri-augustus",
    name: "Tabiri Augustus",
    hero: {
      title: "Tabiri Augustus: A Personal Brand for an AI Educator.",
      text: "A portfolio website that turns the mission and method of Tabiri into a clear path to a free session.",
    },
    cover: "/Offers%20images/web%20solution/Web-development-tabiri-cover-img.jpeg",
    kind: "Brand Portfolio",
  },
  {
    slug: "nneka-akwitti",
    name: "Nneka Akwitti",
    hero: {
      title: "Nneka Akwitti: Beth Consulting.",
      text: "A brand website that presents operational expertise with calm clarity and a clear path to a consultation.",
    },
    cover: "/Offers%20images/web%20solution/nneka-cover-img.png",
    kind: "Brand Portfolio",
  },
  ...PROJECT_PAGES,
];

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
