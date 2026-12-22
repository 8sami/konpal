"use client";

import { NEWSLETTER_CONSENT } from "@/lib/newsletter-copy";
import { Button, Column, Feedback, Setting, Switch, Text, useToast } from "@once-ui-system/core";
import { useCallback, useEffect, useState } from "react";

type State = { available: boolean; subscribed: boolean };

/** Account settings, Emails: the newsletter switch (src/app/api/account/newsletter). */
export function NewsletterSettings() {
  const [state, setState] = useState<State | null>(null);
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();

  const [loadError, setLoadError] = useState(false);

  const load = useCallback(() => {
    setLoadError(false);
    fetch("/api/account/newsletter")
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json();
      })
      .then(setState)
      .catch(() => setLoadError(true));
  }, []);

  useEffect(load, []);

  const change = async (subscribed: boolean) => {
    setSaving(true);
    try {
      const response = await fetch("/api/account/newsletter", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subscribed }),
      });
      const body = await response.json().catch(() => null);
      if (!response.ok) throw new Error(body?.error?.message ?? "Could not save. Try again later.");
      setState({ available: true, subscribed: body.subscribed });
    } catch (error) {
      addToast({
        tone: "danger",
        message: error instanceof Error ? error.message : "Could not save.",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loadError) {
    return (
      <Feedback tone="danger" title="Could not load your email settings.">
        <Button size="s" variant="secondary" label="Retry" onClick={load} />
      </Feedback>
    );
  }

  return (
    <Column fillWidth gap="16">
      <Setting
        label="Newsletter"
        description={NEWSLETTER_CONSENT}
        control={
          <Switch
            id="newsletter-switch"
            aria-label="Newsletter"
            checked={state?.subscribed ?? false}
            loading={state === null || saving}
            disabled={!state?.available}
            onCheckedChange={change}
          />
        }
      />
      {state && !state.available && (
        <Text textVariant="body-default-s" onBackground="neutral-weak">
          The newsletter is not set up for this app yet.
        </Text>
      )}
    </Column>
  );
}
