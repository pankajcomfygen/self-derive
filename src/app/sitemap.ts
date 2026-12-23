import type { MetadataRoute } from "next";
import { posts } from "@/data/blogs";
import { cars } from "@/data/cars";
import { pages } from "@/data/pages";
import { siteUrl } from "@/lib/site";

/** Canonical, indexable URLs only. Image credits is noindex, so it is left out. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...Object.values(pages).map((p) => p.path).filter((p) => p !== pages.credits.path), ...cars.map((c) => `/cars/${c.slug}`)];
  return [...paths.map((path) => ({ url: `${siteUrl}${path}` })), ...posts.map((p) => ({ url: `${siteUrl}/blogs/${p.slug}`, lastModified: p.date }))];
}
