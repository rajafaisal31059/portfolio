/**
 * The public origin of the site, used for canonical URLs, the sitemap and
 * link previews. CI sets NEXT_PUBLIC_SITE_URL for production builds; local
 * builds fall back to the dev server.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

/**
 * The date of this build. The site is static, so "today" on the timeline
 * is the day it was last built. CI rebuilds monthly to keep it current.
 * Kept at module scope so rendering stays pure.
 */
export const buildDate = new Date();
