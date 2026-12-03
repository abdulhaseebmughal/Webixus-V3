/** Single source for the services shown in the navbar (and anywhere else that lists them). */
export type ServiceSub = {
  label: string;
  /** id of the matching section on the service page. Omitted when that page has no such section yet. */
  anchor?: string;
  /** Small secondary text shown under the label in the navbar menu. */
  note?: string;
  /** One line on what the item does, shown on the homepage cards. */
  text: string;
};

export type Service = {
  title: string;
  slug: string;
  short: string;
  subs: ServiceSub[];
};

export const SERVICES: Service[] = [
  {
    title: "AI Solutions",
    slug: "ai-solutions",
    short: "AI that finds, answers and follows up with your clients.",
    subs: [
      { label: "AI client system", text: "A system that guides the right visitors toward a conversation with you." },
      { label: "AI assistants & chatbots", text: "Answer questions and guide visitors on your site at any hour." },
      { label: "Workflow automation", text: "Hand repeat tasks to automation so your time goes to clients." },
      { label: "CRM & lead funnels", text: "Capture, track and follow up every enquiry in one place.", anchor: "crm-lead-funnels" },
    ],
  },
  {
    title: "Content Solutions",
    slug: "content-solutions",
    short: "Content that explains, engages and converts.",
    subs: [
      { label: "Reels & short videos", text: "Short videos that explain your work and keep people watching.", anchor: "short-form-video" },
      { label: "Promo & product videos", text: "Clear videos that show what you offer and why it matters." },
      { label: "AI-powered content", text: "Content made faster with AI and checked by people.", anchor: "ai-powered-content", note: "Powered by Flowmac" },
      { label: "Video editing", text: "Raw footage turned into clean videos that are ready to post." },
    ],
  },
  {
    title: "Web Solutions",
    slug: "web-solutions",
    short: "Websites and platforms built to convert.",
    subs: [
      { label: "Business websites", text: "Clear sites that explain what you do and lead to a next step.", anchor: "business-websites" },
      { label: "E-commerce", text: "Online stores that are easy to browse and easy to buy from." },
      { label: "Web apps & SaaS", text: "Custom web tools and platforms built around how you work." },
      { label: "UI/UX design", text: "Layouts and flows designed so people know what to do next." },
    ],
  },
  {
    // Brand and marketing share one page; the marketing subs are anchored sections on it.
    title: "Brand & Marketing",
    slug: "brand-solutions",
    short: "Brands that are clear, distinct and remembered.",
    subs: [
      { label: "Brand identity & strategy", text: "A clear look and message that people remember.", anchor: "brand-identity-strategy" },
      { label: "SEO & AI search (AEO)", text: "Be found on Google and inside AI answers.", anchor: "seo-aeo" },
      { label: "Paid ads", text: "Ads that bring the right people to the right page.", anchor: "paid-ads" },
      { label: "Lead generation & analytics", text: "Bring in leads and see what is working.", anchor: "lead-gen" },
    ],
  },
];

export const serviceHref = (service: Service) => `/services/${service.slug}`;
export const subHref = (service: Service, sub: ServiceSub) =>
  `/services/${service.slug}${sub.anchor ? `#${sub.anchor}` : ""}`;
