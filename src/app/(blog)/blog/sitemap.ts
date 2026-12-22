import type { MetadataRoute } from "next";
import { baseURL, blog } from "@/resources";
import { getPosts } from "@/utils/utils";

/** /blog/sitemap.xml: the blog's index and every post. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = (path: string) => `${baseURL.replace(/\/$/, "")}${path}`;
  const posts = await getPosts(["src", "content", "blog"]);

  return [
    { url: url(blog.home.path), changeFrequency: "weekly", priority: 0.8 },
    ...posts.map((post) => ({
      url: url(`${blog.home.path}/${post.slug}`),
      lastModified: post.metadata.publishedAt || undefined,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
