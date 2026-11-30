/**
 * The public origin of the site, used for canonical URLs, the sitemap and
 * link previews. Set NEXT_PUBLIC_SITE_URL once there is a custom domain;
 * until then Vercel's production URL is used.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

/**
 * The date of this build. The site is static, so "today" on the timeline
 * is the day it was last deployed. Kept at module scope so rendering stays pure.
 */
export const buildDate = new Date();
