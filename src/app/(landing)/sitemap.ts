import type { MetadataRoute } from "next";
import { baseURL, landing } from "@/resources";

/**
 * /sitemap.xml: the landing page at `/` (never `/home`, which is the same
 * page for dashboard users) and the marketing and legal pages. The blog
 * surface serves its own at /blog/sitemap.xml.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${baseURL.replace(/\/$/, "")}${path}`;

  return [
    ...Object.values(landing).map((page) => ({
      url: url(page.path),
      changeFrequency: "weekly" as const,
      priority: page.path === landing.home.path ? 1 : 0.7,
    })),
  ];
}
