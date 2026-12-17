import type { MetadataRoute } from "next";
import { SERVICE_PAGES } from "@/data/service-pages";
import { SITE_URL } from "@/lib/site";

/** /sitemap.xml: the offer pages (services with an offer block) as they become ready. */
export default function sitemap(): MetadataRoute.Sitemap {
  return SERVICE_PAGES.filter((s) => s.offer).map((s) => ({
    url: `${SITE_URL}/services/${s.slug}`,
    changeFrequency: "monthly",
    priority: s.slug === "found-trusted-booked" ? 1 : 0.8,
  }));
}
