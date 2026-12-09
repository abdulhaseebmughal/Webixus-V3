import { Compass, Layers, Rocket } from "lucide-react";
import type { ReactNode } from "react";
import type { PricingPlan } from "@/components/ui/pricing-module";

export type Solution = {
  id: string;
  label: string;
  title: string;
  description: string;
  metaLabel: string;
  meta: string;
  /** Optional id for the card, so the navbar can deep-link to it (/services/slug#anchor). */
  anchor?: string;
  /** Soft panel background (Tailwind gradient stops). */
  tint: string;
  /** Shows the three plans under the card. Only the AI voice card has pricing for now. */
  showPricing?: boolean;
  /** Real work to show, in order. Without any, an empty preview frame is shown. */
  projects?: Project[];
  /** Brand work shown instead of projects: turnable 3D logos, or a gallery with the 3D guidelines book. */
  showcase?: Showcase;
  /** Written details shown when the card opens, instead of projects (used by the service pages). */
  details?: ReactNode;
  /** Keeps the small label off the card (the mascot still uses it). */
  hideLabel?: boolean;
  /** The mascot's first line and quick questions in its chat. Without them it greets with the card title. */
  chat?: { greeting: string; suggestions: string[]; thought?: string };
};

/** cover: the image fills the whole tile (square artwork with its own background). */
export type ShowcaseImage = { src: string; alt: string; cover?: boolean };
/** A video on Google Drive (shared as "anyone with the link"). ratio is width/height, e.g. "16/9". */
export type ShowcaseVideo = { id: string; title: string; ratio: string; badge?: string; description?: string; thumb?: string };
export type Showcase =
  | { kind: "logos"; title: string; items: ShowcaseImage[] }
  | { kind: "gallery"; title: string; items: ShowcaseImage[]; book?: boolean }
  /** Videos played in place: "stack" one under another, "grid" side by side. */
  | { kind: "videos"; title: string; layout: "stack" | "grid"; items: ShowcaseVideo[] }
  /** Short-form videos in the stacked drag carousel; tapping the front one plays it. */
  | { kind: "carousel"; title: string; items: ShowcaseVideo[] };

const THUMBS = "/Offers%20images/Content%20solution/thumbs";

const BRAND = "/Offers%20images/Brand%20%20solution";

export type Project = {
  title: string;
  text: string;
  image: string;
  alt: string;
  /** Image width / height, e.g. "4/3". Defaults to 16/9. */
  ratio?: string;
  /** Shown in the little browser bar above the screenshot. */
  domain?: string;
  /** Live link; the "Visit Live Project" button only appears when there is one. */
  url?: string;
  /** Case study page; adds a "View Case Study" button. */
  caseStudy?: string;
};

export type OfferPage = {
  slug: string;
  name: string;
  hero: { title: string; text: string };
  heading: string;
  intro: string;
  solutions: Solution[];
};

const TINTS = {
  green: "from-[#e9f4d6] to-[#d9edbd]",
  blue: "from-[#e6edf8] to-[#d6e2f4]",
  rose: "from-[#f6e6e8] to-[#eed5d9]",
  sand: "from-[#f4eedb] to-[#eae0c2]",
};
export const TINT_ORDER = [TINTS.green, TINTS.blue, TINTS.rose, TINTS.sand];

/** The same three plans are offered on every offer page. */
const FEATURES = [
  "Discovery & scope session",
  "Core build and setup",
  "Launch & handover",
  "Custom integrations",
  "Strategy & roadmap",
  "Team onboarding & training",
];
const withFeatures = (included: number) => FEATURES.map((label, i) => ({ label, included: i < included }));

export const PLANS: PricingPlan[] = [
  {
    id: "foundational",
    name: "Foundational",
    description: "A focused first version to get you live and working.",
    icon: <Layers className="size-5" />,
    price: "$3500",
    overview: "30 days of support",
    features: withFeatures(3),
  },
  {
    id: "standard",
    name: "Standard",
    description: "A complete solution shaped around how your business runs.",
    icon: <Rocket className="size-5" />,
    price: "$5500",
    overview: "60 days of support",
    features: withFeatures(4),
    recommended: true,
  },
  {
    id: "consult",
    name: "Consult",
    description: "Expert guidance before you build. Pick the session that suits you.",
    icon: <Compass className="size-5" />,
    price: "$99",
    priceNote: "per consultation",
    overview: "",
    features: [],
    options: [
      {
        title: "Founder Consulting Call",
        text: "A one to one call with the Webixus founder about your goals and next steps.",
        price: "$99",
        priceNote: "per consultation",
        cta: { label: "Book a Call", href: "/contact" },
      },
      {
        title: "AI Consulting",
        text: "Get answers instantly from Webeee our AI consultant right here on the Webixus website.",
        cta: { label: "Chat with Webeee", href: "/contact" },
        outlined: true,
      },
    ],
  },
];

/** Builds the solution cards for an offer, numbering them and cycling the soft tints. */
function solutions(
  prefix: string,
  items: (Omit<Solution, "id" | "label" | "tint" | "metaLabel"> & { metaLabel?: string })[],
): Solution[] {
  return items.map((item, i) => ({
    ...item,
    id: item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    label: prefix,
    metaLabel: item.metaLabel ?? "The Goal",
    tint: TINT_ORDER[i % TINT_ORDER.length],
  }));
}

/** Marketing work lives on the Brand & Marketing page, after the brand solutions. */
const MARKETING_SOLUTIONS = solutions("Marketing Solution", [
      {
        title: "Paid Ads Management",
        anchor: "paid-ads",
        description: "Planned tested and managed ad campaigns on the platforms where your buyers spend time.",
        meta: "Spend your budget where it brings real measurable returns.",
      },
      {
        title: "SEO & AI search (AEO)",
        anchor: "seo-aeo",
        description: "Search and answer engine optimisation so you appear on Google and in AI assistants.",
        meta: "Be the business people and AI tools recommend when it matters.",
      },
      {
        title: "Lead Funnels & B2B Outreach",
        anchor: "lead-gen",
        description: "Funnels prospect lists and outreach sequences that start real conversations.",
        meta: "Keep a steady flow of qualified leads coming into your pipeline.",
      },
      {
        title: "Analytics & Reporting",
        description: "Tracking dashboards and clear reports that show what is working and what is not.",
        meta: "Make decisions from real numbers instead of guesswork.",
      },
]);

export const OFFER_PAGES: OfferPage[] = [
  {
    slug: "ai-solutions",
    name: "AI Solutions",
    hero: {
      title: "AI Solutions That Work the Way You Do.",
      text: "From an assistant trained on your own voice to a complete AI driven SaaS product we build intelligent systems around your business your knowledge and your goals.",
    },
    heading: "Choose the Solution That Fits",
    intro: "Open a solution to see real work what is included and the plans available.",
    solutions: solutions("AI Solution", [
      {
        title: "Train On Your Voice",
        showPricing: true,
        description:
          "An AI assistant trained on your own writing talks and expertise so every visitor gets answers in your words at any hour.",
        meta: "Turn your knowledge into an always on guide that answers questions qualifies leads and sounds like you not like a bot.",
        // The Paraag Amin project is hidden from the live site for now (see HIDDEN_WORK in lib/case-studies).
        // To show it again put this back as the project of this solution:
        // { title: "Paraag Amin", text: "An AI assistant trained on the essays of Paraag answers visitors in his own voice and guides them to the right next step.",
        //   image: "/Offers%20images/AI%20solution/parag.jpg", alt: "Paraag Amin website built by Webixus", domain: "paraagamin.com",
        //   url: "https://paraagamin.com/", caseStudy: "/case-studies/paraag-amin" }
        projects: [],
      },
      {
        title: "AI Driven SaaS Product (EMS)",
        description:
          "A custom AI powered SaaS platform built as an EMS that brings your people data and daily workflows into one smart dashboard.",
        meta: "Replace scattered spreadsheets and manual admin with one product your team actually enjoys using ready to scale.",
        projects: [
          {
            title: "Team Webixus EMS",
            text: "An AI driven SaaS product for managing teams and daily operations all from one smart dashboard.",
            image: "/Offers%20images/AI%20solution/Team.jpg",
            alt: "Team Webixus EMS project",
            domain: "Live demo",
            url: "https://webixus-management-system-frontend.vercel.app/",
            caseStudy: "/case-studies/team-webixus-ems",
          },
        ],
      },
      {
        title: "CRM & lead funnels",
        anchor: "crm-lead-funnels",
        description: "Set up the system behind your leads.",
        metaLabel: "What We Do",
        meta: "We connect your forms pages and follow ups to a CRM so every enquiry is captured tracked and followed up.",
      },
    ]),
  },
  {
    slug: "web-solutions",
    name: "Web Solutions",
    hero: {
      title: "Websites and Platforms Built to Convert.",
      text: "Fast clear and conversion focused websites stores and web applications that earn trust and turn visitors into enquiries.",
    },
    heading: "Choose the Solution That Fits",
    intro: "Open a solution to see what is included and the plans available.",
    solutions: solutions("Web Solution", [
      {
        title: "Business Website",
        anchor: "business-websites",
        description: "Fast clear business websites that explain what you do and make it easy for the right customers to get in touch.",
        meta: "Earn trust in seconds and turn more of your traffic into real enquiries.",
        projects: [
          {
            title: "Stallyckan i Mark",
            text: "A website for a Swedish non profit offering animal and nature based activities for people with disabilities.",
            image: "/Offers%20images/web%20solution/stallyckan-cover.jpg",
            alt: "Stallyckan i Mark website built by Webixus",
            ratio: "4/3",
            domain: "stallyckan.se",
            url: "https://www.stallyckan.se/",
            caseStudy: "/case-studies/stallyckan",
          },
          {
            title: "Rachel Edionwele",
            text: "A warm appetising website for Wholesome Bliss Bakery that showcases guilt free treats with a simple path to shop.",
            image: "/Offers%20images/web%20solution/rech.jpeg",
            alt: "Wholesome Bliss Bakery website built by Webixus",
            ratio: "4/3",
            domain: "Live site",
            url: "https://sweet-haven-bakery-wine.vercel.app/",
            caseStudy: "/case-studies/rachel-edionwele",
          },
        ],
      },
      {
        title: "Brand Portfolio",
        description: "Personal brand and portfolio websites that present your story expertise and work with clarity and character.",
        meta: "Position yourself as the go to expert and turn visitors into real conversations.",
        projects: [
          {
            title: "Tabiri Augustus",
            text: "A personal brand website for an AI learning strategist who helps African students use AI to study smarter.",
            image: "/Offers%20images/web%20solution/Web-development-tabiri-cover-img.jpeg",
            alt: "Tabiri Augustus website built by Webixus",
            ratio: "4/3",
            domain: "Live site",
            url: "https://tabiri-augustus.vercel.app/",
            caseStudy: "/case-studies/tabiri-augustus",
          },
          {
            title: "Nneka Akwitti",
            text: "A brand website for Beth Consulting Limited presenting operational consulting with a clear path to book a consultation.",
            image: "/Offers%20images/web%20solution/nneka-cover-img.png",
            alt: "Beth Consulting Limited website built by Webixus",
            ratio: "4/3",
            domain: "nneka.vercel.app",
            url: "https://nneka.vercel.app/",
            caseStudy: "/case-studies/nneka-akwitti",
          },
        ],
      },
    ]),
  },
  {
    slug: "brand-solutions",
    name: "Brand & Marketing",
    hero: {
      title: "Brands That Are Clear Distinct and Remembered.",
      text: "Strategy identity and design systems that make your business recognisable and consistent everywhere it shows up.",
    },
    heading: "Choose the Solution That Fits",
    intro: "Open a solution to see what is included and the plans available.",
    solutions: [
      ...solutions("Brand Solution", [
      {
        title: "Brand Strategy",
        anchor: "brand-identity-strategy",
        description: "Positioning messaging and personality defined around who you serve and what makes you different.",
        meta: "Give every decision page and post one clear direction.",
      },
      {
        title: "Logo & Visual Identity",
        description: "A distinctive logo colours type and visual language that feel like your business.",
        meta: "Be recognised at a glance and look as good as the work you do.",
        showcase: {
          kind: "logos",
          title: "Logos We Designed",
          items: [
            { src: `${BRAND}/logos/19.jpg`, alt: "Wholesome Bliss Bakery logo", cover: true },
            { src: `${BRAND}/logos/29.jpg`, alt: "CareMed Healthcare logo" },
            { src: `${BRAND}/logos/37.jpg`, alt: "RAD Communication Academy logo", cover: true },
            { src: `${BRAND}/logos/38.jpg`, alt: "Lotus emblem logo", cover: true },
            { src: `${BRAND}/logos/41.jpg`, alt: "MM logo" },
            { src: `${BRAND}/logos/stallyckan_logo_small-185x30.png`, alt: "Stallyckan logo" },
          ],
        },
      },
      {
        title: "Brand Guidelines",
        description: "A practical guide that shows your team and partners how to use the brand correctly.",
        meta: "Stay consistent across every channel without reinventing it each time.",
        showcase: {
          kind: "gallery",
          title: "Brand Guidelines Work",
          book: true,
          items: [
            { src: `${BRAND}/brand%20guidliness/stallyckan-web.jpg`, alt: "Stallyckan brand showcase" },
            { src: `${BRAND}/brand%20guidliness/1.png`, alt: "Cosmos Imoru personal brand showcase" },
            { src: `${BRAND}/brand%20guidliness/3.png`, alt: "Wholesome Bliss Bakery brand showcase" },
            { src: `${BRAND}/brand%20guidliness/10.png`, alt: "Brand guidelines showcase" },
            { src: `${BRAND}/brand%20guidliness/11.png`, alt: "Brand guidelines showcase" },
            { src: `${BRAND}/brand%20guidliness/12.png`, alt: "Brand guidelines showcase" },
            { src: `${BRAND}/brand%20guidliness/16.png`, alt: "Brand guidelines showcase" },
            { src: `${BRAND}/brand%20guidliness/15.png`, alt: "Brand guidelines showcase" },
          ],
        },
      },
      {
        title: "Brand Collateral Design",
        description: "Business cards stationery social templates packaging and print pieces that carry your brand into every touchpoint.",
        meta: "Look polished and recognisable everywhere your brand appears on screen and in hand.",
      },
    ]),
      ...MARKETING_SOLUTIONS,
    ],
  },
  {
    slug: "content-solutions",
    name: "Content Solutions",
    hero: {
      title: "Content That Explains Engages and Converts.",
      text: "Video visuals and copy that explain what you do hold attention and keep your audience coming back.",
    },
    heading: "Choose the Solution That Fits",
    intro: "Open a solution to see what is included and the plans available.",
    solutions: solutions("Content Solution", [
      {
        title: "Long Form",
        description: "Long form edits for YouTube podcasts and brand stories that keep viewers watching from the first minute to the last.",
        meta: "Turn your expertise into videos people actually finish and trust you more because of it.",
        showcase: {
          kind: "videos",
          title: "Long Form Work",
          layout: "stack",
          items: [
            { id: "1p5Ss8FtJ42K3ZN_s7DwjHBorVLSTG-pd", title: "Long form edit 01", ratio: "16/9" },
            { id: "13aTPtplqmLI_6h9Oy-ang8-1nwGHL90r", title: "Long form edit 02", ratio: "16/9" },
          ],
        },
      },
      {
        title: "Reels & Short Videos",
        anchor: "short-form-video",
        description: "Scroll stopping reels and shorts edited for Instagram TikTok and YouTube Shorts.",
        meta: "Stay visible every week with short videos that stop the scroll and build familiarity.",
        showcase: {
          kind: "carousel",
          title: "Short Form Work",
          items: [
            { id: "1Ii69EsHP25myL7Vlk8WqSUDx7kUl1GHX", title: "Creator Reel", badge: "Reel", description: "A punchy creator reel built to hold attention.", ratio: "9/16" },
            { id: "1o3nqNYenASwf2XiBArHzt4CRoDPGZkVF", title: "Gaming Edit", badge: "Gaming", description: "Fast cuts and timing for a gaming audience.", ratio: "9/16" },
            { id: "10Lj3C8nY7nSaCOjpmZybx7LTgyiK429L", title: "Short Form Edit", badge: "Short", description: "A vertical edit made for the feed.", ratio: "9/16" },
            { id: "1bGkAOwoadRY4IK7_NbDn5DnC-vcAGR27", title: "Short Form Edit", badge: "Short", description: "Clean pacing that keeps viewers to the end.", ratio: "9/16" },
            { id: "1UYw9uE0vpp8KOv4wokq3uszdjdtuQ4Tm", title: "Talking Head", badge: "Talking Head", description: "A talking head reel with captions and rhythm.", ratio: "9/16" },
            { id: "1TIR5lDsySUL__Pv_x0o9M25ycNtOg3nd", title: "Real Estate Reel", badge: "Real Estate", description: "A property reel that sells the space.", ratio: "9/16" },
          ].map((v) => ({ ...v, thumb: `${THUMBS}/${v.id}.jpg` })),
        },
      },
      {
        title: "UGC",
        description: "Authentic user generated style ads that feel native to social feeds and sell without feeling like ads.",
        meta: "Build trust and drive sales with content that looks like a real customer recommendation.",
        showcase: {
          kind: "videos",
          title: "UGC Work",
          layout: "grid",
          items: [
            { id: "1KZcqo_-tvOSaWv3mqmnDsWDBqAnbfr8F", title: "Groomie ad", ratio: "9/16" },
            { id: "11_ecQnDaz4ELc-H4ZAoJmypmL1cVMKkT", title: "Pawfy ad", ratio: "9/16" },
          ],
        },
      },
      {
        title: "AI powered content",
        anchor: "ai-powered-content",
        description: "Content made faster with AI and checked by people.",
        metaLabel: "What You Get",
        meta: "Scripts captions visuals and short videos in your voice.",
      },
    ]),
  },
];

export const getOfferPage = (slug: string) => OFFER_PAGES.find((o) => o.slug === slug);
