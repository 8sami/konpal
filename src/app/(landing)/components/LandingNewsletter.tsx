"use client";

import { useNewsletter } from "@/lib/newsletter";
import { Button, Column, Heading, Input, Row, Text } from "@once-ui-system/core";
import { useLocale } from "@/components/LocaleProvider";
import { labelsFor } from "@/lib/i18n";
import { landingLabels } from "@/content/landing/labels";
import type React from "react";

/**
 * A newsletter box near the foot of the landing page, on the same Aveiro form
 * as the blog's (src/lib/newsletter.ts). It renders nothing until
 * NEXT_PUBLIC_AVEIRO_SITE_ID is set, so a new app shows no dead form.
 */
export const LandingNewsletter: React.FC<React.ComponentProps<typeof Column>> = ({ ...flex }) => {
  const { email, setEmail, pending, subscribe } = useNewsletter();
  const t = labelsFor(landingLabels, useLocale()).newsletter;
  if (!process.env.NEXT_PUBLIC_AVEIRO_SITE_ID) return null;

  return (
    <Column fillWidth horizontal="center" {...flex}>
      <Column
        maxWidth="m"
        gap="20"
        padding="40"
        radius="l"
        horizontal="center"
        align="center"
        background="surface"
        border
        s={{ padding: "24" }}
      >
        <Column gap="8" horizontal="center">
          <Heading as="h2" textVariant="heading-strong-l" wrap="balance">
            {t.title}
          </Heading>
          <Text textVariant="body-default-m" onBackground="neutral-weak" wrap="balance">
            {t.description}
          </Text>
        </Column>
        <Row maxWidth="24rem" themeBorder="rounded">
          <Input
            id="landing-newsletter-email"
            type="email"
            placeholder={t.placeholder}
            aria-label={t.placeholder}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") subscribe();
            }}
            suffix={
              <Button
                id="landing-newsletter-button"
                size="s"
                style={{ marginRight: "-0.5rem" }}
                disabled={pending}
                loading={pending}
                onClick={subscribe}
              >
                {t.button}
              </Button>
            }
          />
        </Row>
      </Column>
    </Column>
  );
};
