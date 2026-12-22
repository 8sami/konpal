"use client";

import { AvatarGroup, Card, Column, Heading, Media, Row, Text } from "@once-ui-system/core";
import { formatDate } from "@/utils";
import type { BlogPost } from "@/utils/utils";
import { authorLine, PostMeta } from "./meta";

interface PostRowProps {
  post: BlogPost;
  /** Where the row links; the blog passes /blog/<slug>, Spotlight its essay route. */
  href: string;
  /** Byline for posts without a `team` in their frontmatter (one-author sites). */
  author?: { name: string; avatar: string };
}

/*
 * One line of a post archive: date and tag, then title and summary, with a
 * small cover on the right when the post has one. Shared by the blog and
 * Spotlight so every list of posts in the app reads the same way.
 */
export function PostRow({ post, href, author }: PostRowProps) {
  const team = post.metadata.team?.length ? post.metadata.team : author ? [author] : [];
  const avatars = team.map((person) => ({ src: person.avatar }));
  const authors = authorLine(team);

  return (
    <Card
      href={href}
      fillWidth
      gap="32"
      paddingY="20"
      paddingX="16"
      radius="l"
      vertical="center"
      background="transparent"
      border="transparent"
      transition="micro-medium"
      s={{ gap: "16", paddingX: "8" }}
    >
      <Column minWidth="9rem" maxWidth="9rem" gap="4" s={{ hide: true }}>
        <Text textVariant="label-default-s" onBackground="neutral-weak">
          {formatDate(post.metadata.publishedAt, false)}
        </Text>
        {post.metadata.tag && (
          <Text textVariant="label-strong-s" onBackground="brand-medium">
            {post.metadata.tag}
          </Text>
        )}
      </Column>
      <Column flex={1} gap="8">
        <Row hide s={{ hide: false }}>
          <PostMeta post={post} />
        </Row>
        <Heading as="h3" textVariant="heading-strong-l" wrap="balance" data-exclude-nav>
          {post.metadata.title}
        </Heading>
        <Text textVariant="body-default-s" onBackground="neutral-weak" wrap="pretty">
          {post.metadata.summary}
        </Text>
        {authors && (
          <Row gap="8" vertical="center" paddingTop="4">
            <AvatarGroup reverse size="xs" avatars={avatars} limit={2} />
            <Text textVariant="label-default-s" onBackground="neutral-medium">
              {authors}
            </Text>
          </Row>
        )}
      </Column>
      {post.metadata.image && (
        <Column minWidth="12rem" maxWidth="12rem" s={{ minWidth: "6rem", maxWidth: "6rem" }}>
          <Media
            src={post.metadata.image}
            alt=""
            sizes="200px"
            radius="m"
            border="neutral-alpha-weak"
            aspectRatio="4 / 3"
          />
        </Column>
      )}
    </Card>
  );
}
