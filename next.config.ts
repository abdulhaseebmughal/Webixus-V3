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
      { source: "/services/marketing-solutions", destination: "/services/brand-solutions", permanent: true },
      { source: "/offers", destination: "/services", permanent: true },
      { source: "/offers/:slug", destination: "/services/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
