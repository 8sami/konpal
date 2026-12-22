import { schema } from "@/resources";
import { invitationEmail } from "./invitation";
import { isEmailConfigured, sendEmail } from "./send";

export * from "./invitation";
export * from "./send";

/**
 * Email an invitation link. Returns whether it went out: false without
 * RESEND_API_KEY, and false (logged) when Resend refuses, so the caller still
 * shows the link to copy and the invitation itself never fails on email.
 */
export async function sendInvitationEmail(input: {
  to: string;
  orgName: string;
  role: "admin" | "member";
  url: string;
  /** The invitation's id: a retried request with the same id sends once. */
  invitationId: string;
}): Promise<boolean> {
  if (!isEmailConfigured()) return false;

  const { subject, html, text } = invitationEmail({
    productName: schema.name,
    orgName: input.orgName,
    role: input.role,
    url: input.url,
  });
  const result = await sendEmail({
    to: input.to,
    subject,
    html,
    text,
    replyTo: schema.email || undefined,
    idempotencyKey: `invitation-${input.invitationId}`,
  });
  if (!result.ok) console.error(`[email] invitation to ${input.to} not sent: ${result.error}`);
  return result.ok;
}
