"use client";

import { Row, Text } from "@once-ui-system/core";
import { formatDate } from "@/utils";
import type { BlogPost } from "@/utils/utils";

/** "Lorant and Once UI", or "A, B + 2 more" past two names. */
export const authorLine = (team?: { name: string }[]) => {
  if (!team?.length) return null;
  const names = team.map((person) => person.name);
  return names.length <= 2
    ? names.join(" and ")
    : `${names.slice(0, 2).join(", ")} + ${names.length - 2} more`;
};

/** Tag · date, the line above every post title. */
export function PostMeta({ post }: { post: BlogPost }) {
  return (
    <Row gap="8" vertical="center" textVariant="label-default-s" onBackground="neutral-weak">
      {post.metadata.tag && (
        <Text textVariant="label-strong-s" onBackground="brand-medium">
          {post.metadata.tag}
        </Text>
      )}
      {post.metadata.tag && <Text aria-hidden>·</Text>}
      <Text>{formatDate(post.metadata.publishedAt, false)}</Text>
    </Row>
  );
}
