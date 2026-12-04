import { TYPE_LABELS, formatVoiceDate, type VoiceUpdate } from "@/data/client-voices";

/**
 * The page shows no commas, dashes, quotation marks or exclamation marks. Client words keep every word: a "!" becomes
 * a full stop, a dash becomes a space, and commas and quotation marks are left out.
 */
export function clean(s: string) {
  return s
    .replace(/!+/g, ".")
    .replace(/\s*[‒–—―]\s*/g, " ")
    .replace(/(\w)-(\w)/g, "$1 $2")
    .replace(/[,"“”„‘’«»]/g, "")
    .replace(/(^|\s)'|'(\s|$)/g, "$1$2")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/** Two letters for an avatar without a photo */
export function initials(name: string) {
  // Two people: one letter each. One person: first and last name.
  const people = name.split(/\s+and\s+|\s*&\s*/i).filter(Boolean);
  if (people.length > 1) return (people[0][0] + people[1][0]).toUpperCase();
  const words = name.split(/\s+/).filter((w) => /^[A-Za-zÀ-ÿ]/.test(w) && !["of", "a", "the"].includes(w.toLowerCase()));
  return ((words[0]?.[0] ?? "") + (words.length > 1 ? words[words.length - 1][0] : "")).toUpperCase();
}

/** The words a card leads with */
export const bodyText = (v: VoiceUpdate) => clean(v.quote ?? v.description ?? "");

export const subline = (v: VoiceUpdate) => clean([v.clientRole, v.businessName].filter(Boolean).join(" · "));

export const isLinkedIn = (url?: string) => !!url && /^https:\/\/(www\.)?linkedin\.com\//.test(url);

export const dateLabel = (v: VoiceUpdate) => formatVoiceDate(v.publishedAt);

export const tagLabel = (v: VoiceUpdate) => TYPE_LABELS[v.contentType];

/** The filters, in order. A filter is offered only when at least one entry matches it. */
export const FILTERS: { key: string; label: string; match: (v: VoiceUpdate) => boolean }[] = [
  { key: "all", label: "All", match: () => true },
  { key: "posts", label: "Posts", match: (v) => v.contentType === "post" },
  { key: "photos", label: "Photos", match: (v) => v.mediaType === "image" },
  { key: "videos", label: "Video Testimonials", match: (v) => v.contentType === "video" },
  { key: "recommendations", label: "Recommendations", match: (v) => v.contentType === "recommendation" },
  { key: "reviews", label: "Reviews", match: (v) => v.contentType === "review" },
  { key: "partnerships", label: "Partnerships", match: (v) => v.contentType === "partnership" },
];
