import type { MetadataRoute } from "next";
import { buildDate, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, lastModified: buildDate, changeFrequency: "monthly", priority: 1 }];
}
