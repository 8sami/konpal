"use client";

import { Column, HoverCard, Tag, Text } from "@once-ui-system/core";

/**
 * The one sign that a page runs on sample data or without a service: a small
 * tag beside the page title, with what that means in a card on hover or
 * focus. Setup details (env vars, schema files) stay in the docs and the
 * README, never in the page body, so a shipped app's people never read them.
 */
export function DemoNotice({
  label = "Demo",
  children,
}: {
  /** The tag's word: "Demo", "Sample data", "Test mode". */
  label?: string;
  /** What runs differently, in a sentence or two. */
  children: React.ReactNode;
}) {
  return (
    <HoverCard
      placement="bottom-start"
      trigger={
        <Tag tone="warning" size="s" prefixIcon="info" tabIndex={0} aria-label={`${label}: details`}>
          {label}
        </Tag>
      }
    >
      <Column
        marginTop="8"
        padding="16"
        gap="4"
        maxWidth={20}
        background="surface"
        border="neutral-alpha-medium"
        radius="m"
        shadow="l"
      >
        <Text textVariant="body-default-s" onBackground="neutral-medium">
          {children}
        </Text>
      </Column>
    </HoverCard>
  );
}
