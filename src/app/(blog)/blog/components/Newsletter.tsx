"use client";

import type React from "react";
import { Button, Column, Heading, Input, Row, Text } from "@once-ui-system/core";
import { useNewsletter } from "@/lib/newsletter";

/*
 * Newsletter capture as one slim row (see src/lib/newsletter.ts for the Aveiro
 * wiring). It sits mid-page on the blog, so it stays quiet: no glow, no big
 * heading, nothing that competes with the footer's call to action.
 */
export const Newsletter: React.FC<React.ComponentProps<typeof Row>> = ({ ...flex }) => {
  const { email, setEmail, pending, subscribe } = useNewsletter();

  return (
    <Row
      fillWidth
      paddingX="32"
      paddingY="24"
      radius="l"
      gap="24"
      vertical="center"
      horizontal="between"
      background="neutral-alpha-weak"
      border="neutral-alpha-weak"
      s={{ direction: "column", vertical: "start", paddingX: "20" }}
      {...flex}
    >
      <Column gap="4">
        <Heading as="h2" textVariant="heading-strong-m" data-exclude-nav>
          Get new posts by email
        </Heading>
        <Text textVariant="body-default-s" wrap="balance" onBackground="neutral-weak">
          Product updates and build notes, about twice a month. No spam.
        </Text>
      </Column>
      <Row fillWidth maxWidth="24rem" data-border="rounded">
        <Input
          id="newsletter-email"
          type="email"
          placeholder="you@example.com"
          aria-label="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") subscribe();
          }}
          suffix={
            <Button
              id="newsletter-button"
              size="s"
              style={{ marginRight: "-0.5rem" }}
              disabled={pending}
              loading={pending}
              onClick={subscribe}
            >
              Subscribe
            </Button>
          }
        />
      </Row>
    </Row>
  );
};
