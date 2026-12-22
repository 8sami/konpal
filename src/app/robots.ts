import type { MetadataRoute } from "next";
import { baseURL } from "@/resources";

/**
 * The sitemaps this app serves. Each belongs to a surface, and a composition
 * without that surface drops its entry.
 */
const SITEMAPS = [
  "/sitemap.xml",
  "/blog/sitemap.xml",
];

/**
 * /robots.txt: crawl everything public; keep crawlers out of the signed-in
 * product and the API.
 */
export default function robots(): MetadataRoute.Robots {
  const base = baseURL.replace(/\/$/, "");
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/app", "/profile"] },
    sitemap: SITEMAPS.map((path) => `${base}${path}`),
  };
}
