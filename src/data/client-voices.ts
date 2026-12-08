/**
 * Client Voices: the content behind /client-voices.
 *
 * Every entry is a real client experience that is already published somewhere (LinkedIn, the Webixus site) and is
 * approved for publication here. To add one, append an object to VOICES: no page or component needs to change.
 * See docs/client-voices.md for the checklist.
 */

export type ServiceSlug = "web-solutions" | "ai-solutions" | "content-solutions" | "brand-solutions";
export type VoiceType = "recommendation" | "video" | "post" | "partnership" | "review";
export type VoicePlatform = "LinkedIn" | "Google" | "Client review" | "Client video" | "Partnership declaration";

export type VoiceUpdate = {
  id: string;
  clientName: string;
  clientRole?: string;
  businessName?: string;
  /** Photo or logo, a path under /public */
  profileImage?: string;
  /** Webixus services the story relates to (same slugs as src/data/services.ts) */
  serviceCategories: ServiceSlug[];
  contentType: VoiceType;
  sourcePlatform: VoicePlatform;
  /** ISO date (2026-08-25) or month (2026-04). Leave out when the date is not known: the entry is then listed last. */
  publishedAt?: string;
  /** Word for word, from the client */
  quote?: string;
  /** A short neutral line about the content, for entries without a quote */
  description?: string;
  /** "linkedin-embed": mediaUrl is a LinkedIn embed address. "image": an image path. "video": an .mp4 address. */
  mediaType?: "linkedin-embed" | "image" | "video";
  mediaUrl?: string;
  /** Still shown on a video before it plays, a path under /public */
  posterImage?: string;
  /** Height of the embedded post, px */
  embedHeight?: number;
  /** The original post, review or profile. Shown as "View original" */
  originalPostUrl?: string;
  /** The LinkedIn post this entry also lives in, when the media itself is hosted elsewhere */
  linkedinPostUrl?: string;
  caseStudyUrl?: string;
  featured?: boolean;
  /** Nothing is shown unless this is true: confirm the client agreed to it being published */
  approvedForPublication: boolean;
};

export const SERVICE_LABELS: Record<ServiceSlug, string> = {
  "web-solutions": "Web Solutions",
  "ai-solutions": "AI Solutions",
  "content-solutions": "Content Solutions",
  "brand-solutions": "Brand & Marketing",
};

export const TYPE_LABELS: Record<VoiceType, string> = {
  recommendation: "Recommendation",
  video: "Video Testimonial",
  post: "Client Post",
  partnership: "Partnership",
  review: "Review",
};

const IMG = "/Offers%20images/web%20solution";
const embed = (kind: "ugcPost" | "share", id: string) => `https://www.linkedin.com/embed/feed/update/urn:li:${kind}:${id}?collapsed=1`;
const original = (kind: "ugcPost" | "share", id: string) => `https://www.linkedin.com/feed/update/urn:li:${kind}:${id}/`;
const CLOUD = "https://res.cloudinary.com/dz66ywylb/video/upload";

/*
 * Dates of LinkedIn posts come from the post's own id (LinkedIn ids start with the publishing time), so they are the
 * real publishing dates and not estimates.
 */
export const VOICES: VoiceUpdate[] = [
  {
    id: "stallyckan-video-review",
    clientName: "Jeanette Kobilsek",
    clientRole: "Founder",
    businessName: "Stallyckan i Mark",
    profileImage: `${IMG}/jenne.jpg`,
    serviceCategories: ["web-solutions"],
    contentType: "video",
    sourcePlatform: "LinkedIn",
    publishedAt: "2026-08-25",
    description: "Jeanette shares her own experience of working with Webixus.",
    mediaType: "video",
    mediaUrl: `${CLOUD}/v1790350067/zfe5kfcppmxri78lqqmp.mp4`,
    originalPostUrl: original("ugcPost", "7498066738832568320"),
    caseStudyUrl: "/case-studies/stallyckan",
    featured: true,
    approvedForPublication: true,
  },
  {
    id: "stallyckan-client-google",
    clientName: "A client of Stallyckan",
    businessName: "Stallyckan i Mark",
    serviceCategories: ["web-solutions"],
    contentType: "post",
    sourcePlatform: "LinkedIn",
    publishedAt: "2026-07-20",
    description: "A client who found Stallyckan on Google.",
    mediaType: "linkedin-embed",
    mediaUrl: embed("share", "7485073173428813824"),
    embedHeight: 670,
    originalPostUrl: original("share", "7485073173428813824"),
    caseStudyUrl: "/case-studies/stallyckan",
    approvedForPublication: true,
  },
  {
    id: "rachel-video-testimonial",
    featured: true,
    clientName: "Rachel Edionwele",
    clientRole: "Skills & Entrepreneurship Advocate · Bakery Founder",
    businessName: "Wholesome Bliss Bakery",
    profileImage: `${IMG}/rach.jpg`,
    serviceCategories: ["web-solutions"],
    contentType: "video",
    sourcePlatform: "LinkedIn",
    publishedAt: "2026-07-02",
    description: "Unsolicited. Unscripted. Her words.",
    mediaType: "video",
    mediaUrl: `${CLOUD}/v1789070237/Rachel_ixfwsw.mp4`,
    originalPostUrl: original("ugcPost", "7478435192387428352"),
    caseStudyUrl: "/case-studies/rachel-edionwele",
    approvedForPublication: true,
  },
  {
    id: "rachel-linkedin-post",
    clientName: "Rachel Edionwele",
    clientRole: "Skills & Entrepreneurship Advocate · Bakery Founder",
    businessName: "Wholesome Bliss Bakery",
    profileImage: `${IMG}/rach.jpg`,
    serviceCategories: ["web-solutions"],
    contentType: "post",
    sourcePlatform: "LinkedIn",
    publishedAt: "2026-05-19",
    description: "She did not write about her baked goods. She wrote about what finally changed.",
    mediaType: "linkedin-embed",
    mediaUrl: embed("ugcPost", "7462401355882782721"),
    embedHeight: 628,
    originalPostUrl: original("ugcPost", "7462401355882782721"),
    caseStudyUrl: "/case-studies/rachel-edionwele",
    approvedForPublication: true,
  },
  {
    id: "rachel-recommendation",
    featured: true,
    clientName: "Rachel Edionwele",
    clientRole: "Skills & Entrepreneurship Advocate · Bakery Founder",
    businessName: "Wholesome Bliss Bakery",
    profileImage: `${IMG}/rach.jpg`,
    serviceCategories: ["web-solutions"],
    contentType: "recommendation",
    sourcePlatform: "LinkedIn",
    publishedAt: "2026-04",
    quote:
      "I had the pleasure of working with Abdul Haseeb who designed my business website and I can confidently say the experience exceeded my expectations. If you are looking for someone reliable skilled and easy to work with for your website I highly recommend Abdul Haseeb.",
    originalPostUrl: "https://www.linkedin.com/in/rachel-edionwele-401323347/",
    caseStudyUrl: "/case-studies/rachel-edionwele",
    approvedForPublication: true,
  },
  {
    id: "stallyckan-partnership",
    featured: true,
    clientName: "Jeanette Kobilsek",
    clientRole: "Founder",
    businessName: "Stallyckan i Mark",
    profileImage: `${IMG}/jenne.jpg`,
    serviceCategories: ["web-solutions"],
    contentType: "partnership",
    sourcePlatform: "Partnership declaration",
    publishedAt: "2025-07-14",
    description: "Webixus became the Official Digital Partner of Stallyckan i Mark. A long term technical partnership and not a one time project.",
    mediaType: "image",
    mediaUrl: `${IMG}/Webixus_Stallyckan-1_qsembm.png`,
    caseStudyUrl: "/case-studies/stallyckan",
    approvedForPublication: true,
  },
  {
    id: "stallyckan-written-review",
    featured: true,
    clientName: "Jeanette Kobilsek",
    clientRole: "Founder",
    businessName: "Stallyckan i Mark",
    profileImage: `${IMG}/jenne.jpg`,
    serviceCategories: ["web-solutions"],
    contentType: "recommendation",
    sourcePlatform: "LinkedIn",
    publishedAt: "2026-09-20",
    quote:
      "Abdul is a very kind helpful and humble person who has helped me a lot. He is good at explaining things and making them simple for me since I do not know much about the web. Together with his team he is now helping me build a new website for Stallyckan so we can be free of all the trouble with texts and pictures that are not where they should be. I warmly recommend Abdul Haseeb and Webixus.",
    caseStudyUrl: "/case-studies/stallyckan",
    approvedForPublication: true,
  },
  {
    id: "tabiri-review",
    featured: true,
    clientName: "Tabiri Augustus",
    clientRole: "AI Learning Strategist",
    businessName: "UENR Ghana",
    profileImage: `${IMG}/tabiri.jpg`,
    serviceCategories: ["web-solutions"],
    contentType: "review",
    sourcePlatform: "Client review",
    quote:
      "When Abdul offered to build my portfolio my first instinct was caution. I think before I click. But he answered every question directly and delivered with integrity from start to finish. Full project documentation before a single line of code. Communication was clear at every stage. On time. No shortcuts. The final site captures exactly who I am and what I do. If you need someone who builds with intention Abdul is your person.",
    caseStudyUrl: "/case-studies/tabiri-augustus",
    approvedForPublication: true,
  },

  /*
   * Client videos hosted on Cloudinary. Their publishing dates are not known, so they carry none and are listed after
   * the dated entries. Profile details come only from what the site already holds about each client.
   */
  {
    id: "lisa-fanny-video",
    clientName: "Lisa Sjöström and Fanny Engström",
    profileImage: "/clinet%20voice/lisa.jpg",
    serviceCategories: [],
    contentType: "video",
    sourcePlatform: "Client video",
    description: "Lisa Sjöström and Fanny Engström talk about working with Webixus.",
    mediaType: "video",
    mediaUrl: `${CLOUD}/v1790360248/tifmshybcokrkiljlx5p.mp4`,
    posterImage: "/clinet%20voice/cover%20pic.png",
    originalPostUrl: "https://www.linkedin.com/in/lisa-sjostrom/",
    featured: true,
    approvedForPublication: true,
  },
  {
    id: "nneka-video",
    clientName: "Nneka Akwitti",
    businessName: "Beth Consulting Limited",
    profileImage: `${IMG}/neka.jpg`,
    serviceCategories: ["web-solutions"],
    contentType: "video",
    sourcePlatform: "Client video",
    description: "Nneka shares her experience of working with Webixus on the Beth Consulting website.",
    mediaType: "video",
    mediaUrl: `${CLOUD}/v1789070389/nneka_qufhze.mp4`,
    originalPostUrl: "https://www.linkedin.com/in/nneka-akwitti/",
    caseStudyUrl: "/case-studies/nneka-akwitti",
    featured: true,
    approvedForPublication: true,
  },
  {
    id: "tabiri-video",
    clientName: "Tabiri Augustus",
    clientRole: "AI Learning Strategist",
    businessName: "UENR Ghana",
    profileImage: `${IMG}/tabiri.jpg`,
    serviceCategories: ["web-solutions"],
    contentType: "video",
    sourcePlatform: "Client video",
    description: "Tabiri talks about how his portfolio website was built.",
    mediaType: "video",
    mediaUrl: `${CLOUD}/v1789070268/Tabiri_eb21gp.mp4`,
    originalPostUrl: "https://www.linkedin.com/in/tabiri-augustus-064445285/",
    caseStudyUrl: "/case-studies/tabiri-augustus",
    featured: true,
    approvedForPublication: true,
  },
  {
    id: "catherine-video",
    clientName: "Catherine Igwe",
    serviceCategories: ["web-solutions"],
    contentType: "video",
    sourcePlatform: "Client video",
    description: "Catherine shares her experience of working with Webixus on her portfolio website.",
    mediaType: "video",
    mediaUrl: `${CLOUD}/v1789070257/Cathrine_p3vkdo.mp4`,
    featured: true,
    approvedForPublication: true,
  },
];

/** "2026-08-25" or "2026-04" to a Date (UTC), or null */
const toDate = (s?: string) => (s ? new Date(s.length === 7 ? `${s}-01T00:00:00Z` : `${s}T00:00:00Z`) : null);

export function formatVoiceDate(s?: string) {
  const d = toDate(s);
  if (!d || Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-GB", s!.length === 7 ? { month: "long", year: "numeric", timeZone: "UTC" } : { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** An entry needs a client, something to show, and (for embeds) an address. Problems are reported in development. */
function problems(v: VoiceUpdate): string[] {
  const out: string[] = [];
  if (!v.id || !v.clientName) out.push("id and clientName are required");
  if (!v.quote && !v.description && !v.mediaUrl) out.push("needs a quote, a description or media");
  if (v.mediaType && !v.mediaUrl) out.push("mediaType set without mediaUrl");
  if (v.mediaType === "linkedin-embed" && !v.originalPostUrl) out.push("an embedded post needs its originalPostUrl");
  if (v.mediaType === "video" && !/^https:\/\/.+\.mp4$/.test(v.mediaUrl ?? "")) out.push("a video needs an https .mp4 address");
  if (v.publishedAt && !/^\d{4}-\d{2}(-\d{2})?$/.test(v.publishedAt)) out.push("publishedAt must be YYYY-MM or YYYY-MM-DD");
  return out;
}

/**
 * What the page shows: approved and valid entries only, newest first. Entries without a known date come last, in the
 * order they appear in VOICES.
 */
export function publishedVoices(): VoiceUpdate[] {
  const seen = new Set<string>();
  const ok = VOICES.filter((v) => {
    if (!v.approvedForPublication) return false;
    const bad = problems(v);
    if (seen.has(v.id)) bad.push("duplicate id");
    if (bad.length) {
      if (process.env.NODE_ENV !== "production") console.warn(`[client-voices] "${v.id}" skipped: ${bad.join("; ")}`);
      return false;
    }
    seen.add(v.id);
    return true;
  });
  return ok
    .map((v, i) => ({ v, i, t: toDate(v.publishedAt)?.getTime() ?? -Infinity }))
    .sort((a, b) => (a.t === b.t ? a.i - b.i : b.t - a.t))
    .map((x) => x.v);
}
