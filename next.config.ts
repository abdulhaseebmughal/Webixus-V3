import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // AVIF first (smaller), WebP as the fallback
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    // Pictures, 3D models and the crowd sprite sheet rarely change: let browsers keep them for a day
    // and refresh them quietly in the background for a week after that.
    const cache = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];
    return [
      { source: "/assets/:path*", headers: cache },
      { source: "/models/:path*", headers: cache },
      { source: "/projects/:path*", headers: cache },
    ];
  },
  async redirects() {
    return [
      // The five services under their new names
      { source: "/services/chosen-system", destination: "/services/found-trusted-booked", permanent: true },
      { source: "/services/vision-friction-lift", destination: "/services/growth-blueprint", permanent: true },
      { source: "/services/guided-walkthrough", destination: "/services/ai-website-tour", permanent: true },
      // The older service areas are hidden for now (secondary): send them to the services page. Not permanent,
      // so they can come back at the same address.
      { source: "/services/ai-solutions", destination: "/services", permanent: false },
      { source: "/services/content-solutions", destination: "/services", permanent: false },
      { source: "/services/web-solutions", destination: "/services", permanent: false },
      { source: "/services/brand-solutions", destination: "/services", permanent: false },
      { source: "/services/marketing-solutions", destination: "/services", permanent: false },
      { source: "/services/brand-identity", destination: "/services", permanent: false },
      // The Blog is hidden until articles are planned (the page stays in src/app/blog). Not permanent, so it can come back.
      { source: "/blog", destination: "/resources", permanent: false },
      { source: "/offers", destination: "/services", permanent: true },
      { source: "/offers/:slug", destination: "/services/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
