/**
 * The public address of the site, used for canonical links, Open Graph tags and the sitemap.
 * Set NEXT_PUBLIC_SITE_URL in the hosting settings to override it. The fallback is the domain of the
 * Webixus mailbox (haseeb@webixus.com); confirm it is the live site address.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://webixus.com").replace(/\/$/, "");
