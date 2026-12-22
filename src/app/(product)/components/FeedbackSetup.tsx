"use client";

import { Button, Column, Drawer, IconButton, Row, Text } from "@once-ui-system/core";
import { type ReactNode, useState } from "react";

/** Chirio's sign-up; ?ref=stack tells Chirio the account came from Stack. */
const SIGNUP_URL = "https://www.chirio.dev/auth?ref=stack";

const STEPS = [
  "Create a free Chirio account and a board.",
  "Create a project API key.",
  "Set CHIRIO_API_KEY and CHIRIO_FEEDBACK_BOARD in .env.local, then restart.",
];

/**
 * In development, with the feedback slice but no CHIRIO_API_KEY, the shell
 * shows where the Feedback button will be and how to switch it on: an icon
 * button in the phone's top bar, an option in the sidebar's Help menu
 * (`render`). It never renders in a production build (see the layout), so
 * users of a deployed app see nothing until the key is set.
 */
export function FeedbackSetup({
  render,
}: {
  /** Draws the trigger in place of the icon button; `open` shows the steps. */
  render?: (open: () => void) => ReactNode;
} = {}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {render ? render(() => setOpen(true)) : (
      <IconButton
        icon="lightbulb"
        size="m"
        variant="ghost"
        tooltip="Set up feedback"
        tooltipPosition="bottom"
        aria-label="Set up feedback"
        onClick={() => setOpen(true)}
      />
      )}
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        side="right"
        size="m"
        title="Set up feedback"
      >
        <Column fillWidth gap="24" paddingBottom="24">
          <Column gap="8">
            <Text textVariant="heading-strong-m">Hear from your users</Text>
            <Text textVariant="body-default-s" onBackground="neutral-weak">
              With a Chirio key, this button opens a form where signed-in users report bugs and
              ideas with a screenshot of the page, and a What's new button shows your changelog.
            </Text>
          </Column>
          <Column as="ol" gap="12" margin="0" paddingLeft="0">
            {STEPS.map((step, index) => (
              <Row as="li" key={step} gap="12" vertical="start">
                <Row
                  minWidth="24"
                  height="24"
                  radius="full"
                  center
                  border="neutral-alpha-medium"
                >
                  <Text textVariant="label-default-s" onBackground="neutral-weak">
                    {index + 1}
                  </Text>
                </Row>
                <Column paddingTop="2">
                  <Text textVariant="body-default-s">
                    {step}
                  </Text>
                </Column>
              </Row>
            ))}
          </Column>
          <Row gap="12" vertical="center" wrap>
            <Button href={SIGNUP_URL} suffixIcon="arrowUpRight" size="m">
              Get a free key
            </Button>
            <Text textVariant="body-default-xs" onBackground="neutral-weak">
              Free: 1 board, 100 units a month
            </Text>
          </Row>
          <Text textVariant="body-default-xs" onBackground="neutral-weak">
            Only shown in development, until the key is set.
          </Text>
        </Column>
      </Drawer>
    </>
  );
}
