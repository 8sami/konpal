"use client";

import { NEWSLETTER_CONSENT, NEWSLETTER_OPT_IN_COOKIE } from "@/lib/newsletter-copy";
import { Checkbox } from "@once-ui-system/core";
import { useEffect, useState } from "react";

/**
 * The newsletter box on the sign-up form, unticked. Ticking it sets a cookie
 * for this browser session; the dashboard subscribes the address once it is
 * confirmed (src/app/api/account/newsletter). Hidden when the newsletter has
 * no audience token.
 */
export function NewsletterOptIn() {
  const [available, setAvailable] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    fetch("/api/account/newsletter")
      .then((response) => (response.ok ? response.json() : null))
      .then((body) => setAvailable(body?.available === true))
      .catch(() => setAvailable(false));
  }, []);

  if (!available) return null;

  const change = (next: boolean) => {
    setChecked(next);
    document.cookie = next
      ? `${NEWSLETTER_OPT_IN_COOKIE}=1; Path=/; SameSite=Lax`
      : `${NEWSLETTER_OPT_IN_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
  };

  return (
    <Checkbox
      id="newsletter-opt-in"
      label={NEWSLETTER_CONSENT}
      checked={checked}
      onCheckedChange={change}
    />
  );
}
