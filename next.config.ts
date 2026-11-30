import type { NextConfig } from "next";

/**
 * The site is exported as plain static files and hosted on GitHub Pages.
 * Every route is prerendered at build time; there is no server.
 *
 * - `output: "export"` writes the site to ./out.
 * - Images are served as-is, since there is no server to resize them.
 * - Response headers can't be set on GitHub Pages, so there is no headers()
 *   config. The referrer policy is set with a meta tag in the root layout.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
