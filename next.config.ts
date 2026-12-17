import type { NextConfig } from "next";

/**
 * URL structure matches the old WordPress site exactly (trailing slashes,
 * /product/<slug>/ and /service/<slug>/) so existing Google rankings and
 * backlinks keep working after launch.
 */
const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // Old WordPress asset & utility URLs -> new equivalents
      {
        source: "/wp-content/uploads/2024/01/Brochure-Vishwa-Engineering.pdf",
        destination: "/docs/vishwa-engineering-brochure.pdf",
        permanent: true,
      },
      { source: "/home", destination: "/", permanent: true },
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/feed", destination: "/", permanent: true },
      { source: "/product", destination: "/products/", permanent: true },
      { source: "/service", destination: "/services/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
