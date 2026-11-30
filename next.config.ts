import type { NextConfig } from "next";

/**
 * The site is fully static: no cookies, headers or per-request data. Every route
 * is prerendered at build time, so Cache Components and Partial Prefetching
 * (which exist to mix static and request-time content) are left off on purpose.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
