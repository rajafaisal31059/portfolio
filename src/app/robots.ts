import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Built once at export time; GitHub Pages serves the result as a static file.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
