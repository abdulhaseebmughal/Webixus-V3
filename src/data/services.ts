/** Single source for the services shown in the navbar (and anywhere else that lists them). */
export type ServiceSub = {
  label: string;
  /** id of the matching section on the service page. Omitted when that page has no such section yet. */
  anchor?: string;
  /** Small secondary text shown under the label in the navbar menu. */
  note?: string;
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
      { label: "AI client system" },
      { label: "AI assistants & chatbots" },
      { label: "Workflow automation" },
      { label: "CRM & lead funnels", anchor: "crm-lead-funnels" },
    ],
  },
  {
    title: "Content Solutions",
    slug: "content-solutions",
    short: "Content that explains, engages and converts.",
    subs: [
      { label: "Reels & short videos", anchor: "short-form-video" },
      { label: "Promo & product videos" },
      { label: "AI-powered content", anchor: "ai-powered-content", note: "Powered by Flowmac" },
      { label: "Video editing" },
    ],
  },
  {
    title: "Web Solutions",
    slug: "web-solutions",
    short: "Websites and platforms built to convert.",
    subs: [
      { label: "Business websites", anchor: "business-websites" },
      { label: "E-commerce" },
      { label: "Web apps & SaaS" },
      { label: "UI/UX design" },
    ],
  },
  {
    // Brand and marketing share one page; the marketing subs are anchored sections on it.
    title: "Brand & Marketing",
    slug: "brand-solutions",
    short: "Brands that are clear, distinct and remembered.",
    subs: [
      { label: "Brand identity & strategy", anchor: "brand-identity-strategy" },
      { label: "SEO & AI search (AEO)", anchor: "seo-aeo" },
      { label: "Paid ads", anchor: "paid-ads" },
      { label: "Lead generation & analytics", anchor: "lead-gen" },
    ],
  },
];

export const serviceHref = (service: Service) => `/services/${service.slug}`;
export const subHref = (service: Service, sub: ServiceSub) =>
  `/services/${service.slug}${sub.anchor ? `#${sub.anchor}` : ""}`;
