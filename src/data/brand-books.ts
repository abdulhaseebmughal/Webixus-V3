/**
 * Brand portfolios: secondary work, shown on the Portfolio page and teased on the home page.
 * The PDFs live in /public/assets/Brand and are only opened when someone chooses to; they are never preloaded.
 */
export type BrandBook = {
  /** Key into BOOK_PAGES (src/data/brand-pages.ts) */
  slug: string;
  name: string;
  kind: string;
  /** Optimised cover (900px wide JPEG) */
  cover: string;
  /** File in /public/assets/Brand */
  file: string;
  /** Approximate size, so nobody is surprised by a big download */
  size: string;
};

const DIR = "/assets/Brand/";
export const bookHref = (file: string) => DIR + encodeURIComponent(file).replace(/%2F/g, "/");

/** The five with covers, in the order they are shown */
export const BRAND_BOOKS: BrandBook[] = [
  { slug: "shamsi", name: "Shamsi Tennis Academy", kind: "Social style guide", cover: "/assets/brands/tennis.jpg", file: "SHAMSI social style.pdf", size: "43 MB" },
  { slug: "gigis-matcha", name: "Gigi's Matcha", kind: "Brand book", cover: "/assets/brands/gigi_matcha.jpg", file: "gigi's matcha.pdf", size: "14 MB" },
  { slug: "sah", name: "S.A.H Enterprise Inc.", kind: "Brand book", cover: "/assets/brands/shah_enterprices.jpg", file: "SAH.pdf", size: "79 MB" },
  { slug: "dr-omar", name: "Dr Omar", kind: "Brand book", cover: "/assets/brands/dr_omar.jpg", file: "Dr Omer.pdf", size: "28 MB" },
  { slug: "visual-source", name: "Visual Source", kind: "Company profile", cover: "/assets/brands/visual_source.jpg", file: "Visual Source Profile.pdf", size: "36 MB" },
];

/** More documents, without a cover yet */
export const MORE_BOOKS: Pick<BrandBook, "slug" | "name" | "kind" | "file" | "size">[] = [
  { slug: "sysovo", name: "Sysovo", kind: "Company profile", file: "Sysovo Company Profile-1.pdf", size: "43 MB" },
  { slug: "themedic", name: "The Medic", kind: "Brand book", file: "themedic.pdf", size: "41 MB" },
  { slug: "raywind-1", name: "Ray Wind Energy", kind: "Content calendar 1", file: "Raywind-CC1.pdf", size: "18 MB" },
  { slug: "raywind-2", name: "Ray Wind Energy", kind: "Content calendar 2", file: "rf captions cc2.pdf", size: "20 MB" },
];

/** Covers for the home page, the reel and anywhere a small preview is enough */
export const REEL_COVERS = ["b1", "b2", "b3", "b4", "b5"].map((n) => `/assets/reel/${n}.jpg`);
