import { Meta, Schema } from "@once-ui-system/core";
import { baseURL, blog } from "@/resources";
import { getPosts } from "@/utils/utils";
import { BlogClient } from "./client";

export async function generateMetadata() {
  return Meta.generate({
    title: blog.home.title,
    description: blog.home.description,
    baseURL: baseURL,
    image: blog.home.image,
    path: blog.home.path,
  });
}

export default async function Blog() {
  const allPosts = await getPosts(["src", "content", "blog"]);
  const totalPosts = allPosts.length;
  
  return (
    <>
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={blog.home.title}
        description={blog.home.description}
        path={blog.home.path}
      />
      <BlogClient totalPosts={totalPosts} posts={allPosts} />
    </>
  );
}
