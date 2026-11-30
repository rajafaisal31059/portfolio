import { profile } from "@/content/profile";

/**
 * Generated images, served from route handlers in folders named after the
 * file (src/app/og.png, src/app/apple-touch-icon.png). The real extension
 * matters: GitHub Pages picks the Content-Type from it, and link-preview
 * crawlers reject images that aren't served as image/png.
 */
export const socialImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${profile.name}. ${profile.tagline}`,
  type: "image/png",
} as const;

export const appleTouchIcon = {
  url: "/apple-touch-icon.png",
  size: 180,
  type: "image/png",
} as const;
