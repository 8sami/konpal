/**
 * The account side of the newsletter (server-only): Aveiro's audience API,
 * called with a token, for the sign-up opt-in and the Account settings switch.
 * The public forms (src/lib/newsletter.ts) need no token; these calls do,
 * because they act on a known account: AVEIRO_AUDIENCE_TOKEN is an Aveiro API
 * token with the audience:write scope (Aveiro, Settings, API tokens), and the
 * site is NEXT_PUBLIC_AVEIRO_SITE_ID. Without both, the opt-in and the switch
 * stay hidden.
 *
 * Aveiro has no per-person status read, so the choice is kept on the
 * profile (`profiles.newsletter`). Someone who leaves through an email's
 * unsubscribe link still reads as subscribed here until they switch it off.
 */
import { NEWSLETTER_CONSENT } from "@/lib/newsletter-copy";

const AUDIENCE_URL = "https://www.aveiro.app/api/v1/audience/subscribers";

function credentials() {
  const token = process.env.AVEIRO_AUDIENCE_TOKEN;
  const siteId = process.env.NEXT_PUBLIC_AVEIRO_SITE_ID;
  return token && siteId ? { token, siteId } : null;
}

export function isAudienceConfigured(): boolean {
  return credentials() !== null;
}

/** Adds the address with the consent sentence the person agreed to. */
export async function joinAudience(email: string, sourcePath: string): Promise<void> {
  const auth = credentials();
  if (!auth) throw new Error("The newsletter is not configured.");
  const response = await fetch(AUDIENCE_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${auth.token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      siteId: auth.siteId,
      email,
      marketingConsent: true,
      marketingConsentCopy: NEWSLETTER_CONSENT,
      sourcePath,
    }),
  });
  if (!response.ok) throw new Error(`Aveiro answered ${response.status} on subscribe.`);
}

/** Marks the address unsubscribed. Unknown addresses answer 200 too. */
export async function leaveAudience(email: string): Promise<void> {
  const auth = credentials();
  if (!auth) throw new Error("The newsletter is not configured.");
  const url = new URL(AUDIENCE_URL);
  url.searchParams.set("siteId", auth.siteId);
  url.searchParams.set("email", email);
  const response = await fetch(url, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${auth.token}` },
  });
  if (!response.ok) throw new Error(`Aveiro answered ${response.status} on unsubscribe.`);
}
