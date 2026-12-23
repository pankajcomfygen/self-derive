import type { MetadataRoute } from "next";
import { allowIndexing, siteUrl } from "@/lib/site";

/** Crawling stays open on staging so that crawlers can read its noindex tags. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, ...(allowIndexing ? { sitemap: `${siteUrl}/sitemap.xml` } : {}) };
}
