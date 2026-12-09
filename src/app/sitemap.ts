import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** /sitemap.xml. For now it lists the main offer page only; add more pages here when they are ready. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/services/chosen-system`, changeFrequency: "monthly", priority: 1 }];
}
