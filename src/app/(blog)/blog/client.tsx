"use client";

import { useMemo, useState } from "react";
import {
  Button,
  Tag,
  Column,
  Grid,
  Heading,
  IconButton,
  Line,
  Row,
  Text,
} from "@once-ui-system/core";
import { PostRow } from "@/components/posts";
import { Newsletter, Post } from "./components";
import { social } from "@/resources";
import type { BlogPost } from "@/utils/utils";

/*
 * The newest post leads wide, the next two sit beside each other with covers,
 * and everything older is a dated list with small thumbnails, so the page never
 * turns into a wall of the same-sized covers. A topic filter narrows all three.
 */
const LEAD = 3;
const PAGE = 6;

const byDate = (a: BlogPost, b: BlogPost) =>
  new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();

export function BlogClient({ posts }: { totalPosts: number; posts: BlogPost[] }) {
  const sorted = useMemo(() => [...posts].sort(byDate), [posts]);
  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of sorted) {
      if (post.metadata.tag)
        counts.set(post.metadata.tag, (counts.get(post.metadata.tag) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([tag]) => tag);
  }, [sorted]);

  const [tag, setTag] = useState<string | null>(null);
  const [shown, setShown] = useState(PAGE);

  const filtered = tag ? sorted.filter((post) => post.metadata.tag === tag) : sorted;
  const [lead, ...rest] = filtered;
  const pair = rest.slice(0, LEAD - 1);
  const archive = rest.slice(LEAD - 1);

  const pick = (next: string | null) => {
    setTag(next);
    setShown(PAGE);
  };

  return (
    <Column fillWidth maxWidth="l" horizontal="center" paddingX="l" gap="40" s={{ paddingX: "16" }}>
      <Column fillWidth gap="24" paddingTop="32">
        <Row
          fillWidth
          horizontal="between"
          vertical="end"
          gap="24"
          s={{ direction: "column", vertical: "start" }}
        >
          <Column gap="12" maxWidth="s">
            <Heading as="h1" textVariant="display-strong-m">
              Blog
            </Heading>
            <Text textVariant="body-default-l" onBackground="neutral-weak" wrap="balance">
              Product updates, guides and notes from building Stack.
            </Text>
          </Column>
          <Row gap="8">
            {social.map((item) => (
              <IconButton
                key={item.name}
                href={item.link}
                icon={item.icon}
                size="m"
                variant="secondary"
                tooltip={item.name}
              />
            ))}
          </Row>
        </Row>
        {tags.length > 1 && (
          <Row fillWidth gap="8" wrap>
            <Tag label="All" selected={tag === null} onClick={() => pick(null)} />
            {tags.map((name) => (
              <Tag
                key={name}
                label={name}
                selected={tag === name}
                onClick={() => pick(tag === name ? null : name)}
              />
            ))}
          </Row>
        )}
      </Column>

      {lead && (
        <Column fillWidth gap="16">
          <Post post={lead} thumbnail featured />
          {pair.length > 0 && (
            <Grid fillWidth columns={2} s={{ columns: 1 }} gap="16">
              {pair.map((post) => (
                <Post key={post.slug} post={post} thumbnail />
              ))}
            </Grid>
          )}
        </Column>
      )}

      <Newsletter />

      {archive.length > 0 && (
        <Column fillWidth gap="8">
          <Row fillWidth vertical="center" gap="16" paddingX="16" s={{ paddingX: "8" }}>
            <Heading as="h2" textVariant="heading-strong-l" data-exclude-nav>
              {tag ? `More on ${tag}` : "All posts"}
            </Heading>
          </Row>
          <Column fillWidth>
            {archive.slice(0, shown).map((post, index) => (
              <Column key={post.slug} fillWidth>
                {index > 0 && <Line background="neutral-alpha-weak" />}
                <PostRow post={post} href={`/blog/${post.slug}`} />
              </Column>
            ))}
          </Column>
          {shown < archive.length && (
            <Row fillWidth horizontal="center" paddingTop="16">
              <Button variant="secondary" onClick={() => setShown((prev) => prev + PAGE)}>
                Show more
              </Button>
            </Row>
          )}
        </Column>
      )}
    </Column>
  );
}
