"use client";

import { NEWSLETTER_OPT_IN_COOKIE } from "@/lib/newsletter-copy";
import { useEffect } from "react";

/**
 * Finishes a sign-up opt-in: while the sign-up cookie is set, asks the server
 * to subscribe the signed-in, confirmed address. Renders nothing.
 */
export function NewsletterSettle() {
  useEffect(() => {
    if (!document.cookie.includes(`${NEWSLETTER_OPT_IN_COOKIE}=1`)) return;
    fetch("/api/account/newsletter", { method: "POST" }).catch(() => {});
  }, []);
  return null;
}
