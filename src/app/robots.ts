import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    // Permit fetching so crawlers can see the retained noindex meta/header.
    // Blocking all crawling here would prevent them from reading that protection.
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/ui-preview", "/en/ui-preview"] },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
