"use client";

import { AvatarGroup, Card, Column, Heading, Media, Row, Text } from "@once-ui-system/core";
import { authorLine, PostMeta } from "@/components/posts";
import type { BlogPost } from "@/utils/utils";

interface PostProps extends React.ComponentProps<typeof Card> {
  post: BlogPost;
  thumbnail: boolean;
  /** The newest post leads the list as a wide card; the rest share a grid. */
  featured?: boolean;
}

/*
 * The cover runs to the card's edges: no inset frame inside the card's own
 * border, which read as a second, slightly-off outline.
 */
export function Post({ post, thumbnail, featured = false, ...card }: PostProps) {
  const avatars = post.metadata.team?.map((person) => ({ src: person.avatar })) || [];
  const authors = authorLine(post.metadata.team);
  const cover = post.metadata.image && thumbnail;

  return (
    <Card
      href={`/blog/${post.slug}`}
      transition="micro-medium"
      direction={featured ? "row" : "column"}
      radius="l"
      overflow="hidden"
      background="transparent"
      border="neutral-alpha-weak"
      fillWidth
      s={{ direction: "column" }}
      {...card}
    >
      {cover && (
        <Column
          fillWidth={!featured}
          // Ends exactly where the left card of the two-up grid below ends.
          style={featured ? { flex: "0 0 calc(50% - var(--static-space-8))" } : undefined}
          borderBottom={featured ? undefined : "neutral-alpha-weak"}
          borderRight={featured ? "neutral-alpha-weak" : undefined}
          s={{ flex: undefined, fillWidth: true }}
        >
          <Media
            priority={featured}
            sizes={featured ? "(max-width: 768px) 100vw, 760px" : "(max-width: 768px) 100vw, 420px"}
            radius="none"
            cursor="interactive"
            src={post.metadata.image as string}
            alt=""
            aspectRatio="16 / 9"
          />
        </Column>
      )}
      <Column
        flex={1}
        gap={featured ? "16" : "12"}
        padding={featured ? "40" : "20"}
        vertical={featured ? "center" : undefined}
        s={{ padding: "20" }}
      >
        <PostMeta post={post} />
        <Heading
          as="h2"
          data-exclude-nav
          textVariant={featured ? "display-strong-xs" : "heading-strong-l"}
          wrap="balance"
        >
          {post.metadata.title}
        </Heading>
        <Text
          wrap="pretty"
          textVariant={featured ? "body-default-l" : "body-default-s"}
          onBackground="neutral-weak"
        >
          {post.metadata.summary}
        </Text>
        {authors && (
          <Row flex={featured ? undefined : 1} vertical="end" paddingTop={featured ? "16" : "8"}>
            <Row gap="12" vertical="center">
              <AvatarGroup reverse size="xs" avatars={avatars} limit={2} />
              <Text textVariant="label-default-s" onBackground="neutral-medium">
                {authors}
              </Text>
            </Row>
          </Row>
        )}
      </Column>
    </Card>
  );
}
