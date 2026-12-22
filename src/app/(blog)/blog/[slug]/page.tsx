import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Meta,
  Schema,
  AvatarGroup,
  Button,
  Column,
  Heading,
  HeadingNav,
  Line,
  Row,
  Text,
  Media,
} from "@once-ui-system/core";
import { CustomMDX } from "@/components";
import { PostRow } from "@/components/posts";
import { baseURL, blog } from "@/resources";
import { formatDate } from "@/utils";
import { getPosts } from "@/utils/utils";

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const posts = await getPosts(["src", "content", "blog"]);
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}): Promise<Metadata> {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const posts = await getPosts(["src", "content", "blog"]);
  const post = posts.find((post) => post.slug === slugPath);

  if (!post) return {};

  return Meta.generate({
    title: post.metadata.title,
    description: post.metadata.summary,
    baseURL: baseURL,
    image: post.metadata.image || `/api/og/generate?title=${post.metadata.title}`,
    path: `${blog.home.path}/${post.slug}`,
  });
}

export default async function Blog({ params }: { params: Promise<{ slug: string | string[] }> }) {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const posts = await getPosts(["src", "content", "blog"]);
  const post = posts.find((post) => post.slug === slugPath);

  if (!post) {
    notFound();
  }

  const avatars =
    post.metadata.team?.map((person) => ({
      src: person.avatar,
    })) || [];
  const authors = post.metadata.team?.length
    ? post.metadata.team.length <= 2
      ? post.metadata.team.map((person) => person.name).join(" and ")
      : `${post.metadata.team
          .map((person) => person.name)
          .slice(0, 2)
          .join(", ")} + ${post.metadata.team.length - 2} more`
    : null;
  const related = posts
    .filter((other) => other.slug !== post.slug)
    .sort(
      (a, b) =>
        new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime(),
    )
    .slice(0, 3);

  return (
    <Column fillWidth horizontal="center" paddingX="l" s={{ paddingX: "16" }}>
      <Schema
        as="blogPosting"
        baseURL={baseURL}
        path={`${blog.home.path}/${post.slug}`}
        title={post.metadata.title}
        description={post.metadata.summary}
        datePublished={post.metadata.publishedAt}
        dateModified={post.metadata.publishedAt}
        image={
          post.metadata.image || `/api/og/generate?title=${encodeURIComponent(post.metadata.title)}`
        }
        author={
          post.metadata.team && post.metadata.team.length > 0
            ? {
                name: post.metadata.team[0].name,
                url: `${baseURL}${blog.home.path}`,
                image: `${baseURL}${post.metadata.team[0].avatar}`,
              }
            : undefined
        }
      />
      <Column fillWidth maxWidth="m" horizontal="center" gap="24" paddingTop="32">
        <Button href={blog.home.path} variant="tertiary" size="s" prefixIcon="chevronLeft">
          All posts
        </Button>
        <Row gap="8" vertical="center" textVariant="label-default-s" onBackground="neutral-weak">
          {post.metadata.tag && (
            <Text textVariant="label-strong-s" onBackground="brand-medium">
              {post.metadata.tag}
            </Text>
          )}
          {post.metadata.tag && <Text aria-hidden>·</Text>}
          <Text>{post.metadata.publishedAt && formatDate(post.metadata.publishedAt)}</Text>
        </Row>
        <Heading as="h1" textVariant="display-strong-m" align="center" wrap="balance">
          {post.metadata.title}
        </Heading>
        {post.metadata.summary && (
          <Text textVariant="body-default-xl" onBackground="neutral-weak" align="center" wrap="balance">
            {post.metadata.summary}
          </Text>
        )}
        {authors && (
          <Row gap="12" vertical="center">
            {avatars.length > 0 && <AvatarGroup reverse size="s" avatars={avatars} limit={2} />}
            <Text textVariant="label-default-m" onBackground="neutral-medium">
              {authors}
            </Text>
          </Row>
        )}
      </Column>
      {post.metadata.image && (
        <Column fillWidth maxWidth="l" paddingTop="48">
          <Media
            src={post.metadata.image}
            alt=""
            priority
            sizes="(max-width: 1200px) 100vw, 1200px"
            aspectRatio="16 / 9"
            border="neutral-alpha-weak"
            radius="xl"
          />
        </Column>
      )}
      <Row fillWidth maxWidth="l" paddingTop="64" horizontal="center" gap="40">
        <Row flex={1} maxWidth="14rem" m={{ hide: true }} />
        <Column as="article" fillWidth maxWidth="s">
          <CustomMDX source={post.content} />
        </Column>
        <Column
          flex={1}
          maxWidth="14rem"
          fitHeight
          position="sticky"
          top="128"
          gap="16"
          m={{ hide: true }}
        >
          <HeadingNav fitHeight />
        </Column>
      </Row>
      {related.length > 0 && (
        <Column fillWidth maxWidth="m" gap="8" paddingTop="104">
          <Row fillWidth vertical="center" gap="16" paddingX="16" s={{ paddingX: "8" }}>
            <Heading as="h2" textVariant="heading-strong-l" data-exclude-nav>
              Keep reading
            </Heading>
          </Row>
          {related.map((other, index) => (
            <Column key={other.slug} fillWidth>
              {index > 0 && <Line background="neutral-alpha-weak" />}
              <PostRow post={other} href={`/blog/${other.slug}`} />
            </Column>
          ))}
        </Column>
      )}
    </Column>
  );
}
