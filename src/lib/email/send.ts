/**
 * Transactional email over Resend's REST API (server-only).
 *
 * No `resend` dependency, same as billing's Stripe calls: global fetch is the
 * whole client, so an app with the email slice installs exactly what an app
 * without it installs. RESEND_API_KEY switches sending on; EMAIL_FROM is the
 * sender, an address on a domain verified in Resend. Without the key nothing
 * is sent and callers carry on — an invitation still returns its link to copy
 * — so the slice builds and runs on zero environment variables.
 *
 * Calls return a result rather than throwing, like the org guards, so a route
 * handler is one branch and a failed email never fails the request that
 * caused it.
 */

const RESEND_ENDPOINT = "https://api.resend.com/emails";

/** Resend's shared test sender; it delivers only to the account owner's address. */
const TEST_SENDER = "onboarding@resend.dev";

export type EmailMessage = {
  to: string | string[];
  subject: string;
  html: string;
  /** Plain-text part. Clients that block HTML, and spam filters, read it. */
  text: string;
  replyTo?: string;
  /**
   * Resend drops a second send with the same key within 24 hours, so a retried
   * request cannot email someone twice.
   */
  idempotencyKey?: string;
};

export type EmailResult = { ok: true; id: string } | { ok: false; error: string };

export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}

/** The sender: EMAIL_FROM, or Resend's test sender while a domain is not verified yet. */
export function emailFrom(): string {
  return process.env.EMAIL_FROM || TEST_SENDER;
}

export async function sendEmail(message: EmailMessage): Promise<EmailResult> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false, error: "Email is not configured (RESEND_API_KEY is unset)" };

  const headers: Record<string, string> = {
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  };
  if (message.idempotencyKey) headers["Idempotency-Key"] = message.idempotencyKey;

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers,
      cache: "no-store",
      body: JSON.stringify({
        from: emailFrom(),
        to: message.to,
        subject: message.subject,
        html: message.html,
        text: message.text,
        ...(message.replyTo ? { reply_to: message.replyTo } : {}),
      }),
    });
    const body = (await response.json().catch(() => ({}))) as { id?: string; message?: string };
    if (!response.ok || !body.id) {
      return { ok: false, error: body.message || `Resend answered ${response.status}` };
    }
    return { ok: true, id: body.id };
  } catch {
    return { ok: false, error: "Could not reach Resend" };
  }
}
