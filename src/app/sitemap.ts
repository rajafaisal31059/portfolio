import type { MetadataRoute } from "next";
import { buildDate, siteUrl } from "@/lib/site";

// Built once at export time; GitHub Pages serves the result as a static file.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, lastModified: buildDate, changeFrequency: "monthly", priority: 1 }];
}
