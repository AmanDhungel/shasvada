import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // postgres.js is a Node-only driver; keep it out of the server bundle.
  serverExternalPackages: ["postgres"],
  // The site is one page now; old page URLs go to the matching section.
  async redirects() {
    return [
      { source: "/services", destination: "/#services", permanent: true },
      { source: "/work", destination: "/#work", permanent: true },
      { source: "/work/:path*", destination: "/#work", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/book", destination: "/#book", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
