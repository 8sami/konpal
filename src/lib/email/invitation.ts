/**
 * The invitation email, as data: subject, HTML and plain text.
 *
 * Pure, so it is tested without a network or a Next runtime. Table layout and
 * inline styles because that is what mail clients render; one light card that
 * reads the same in clients that force dark mode.
 */

export type InvitationEmailInput = {
  /** The app's name, from `schema.name`. */
  productName: string;
  orgName: string;
  role: "admin" | "member";
  url: string;
  /** Days the link stays valid; organization_invitations defaults to 7. */
  expiresInDays?: number;
};

const ROLE_LABEL = { admin: "an admin", member: "a member" } as const;

/** Escapes the five characters that can break out of HTML text or an attribute. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function invitationEmail({
  productName,
  orgName,
  role,
  url,
  expiresInDays = 7,
}: InvitationEmailInput): { subject: string; html: string; text: string } {
  const subject = `You're invited to join ${orgName} on ${productName}`;
  const lead = `You've been invited to join ${orgName} as ${ROLE_LABEL[role]}.`;
  const fine = `The link works once, for this email address, for ${expiresInDays} days. If you weren't expecting it, you can ignore this email.`;

  const text = [lead, "", `Accept the invitation: ${url}`, "", fine].join("\n");

  const html = `<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#f4f4f5;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border:1px solid #e4e4e7;border-radius:12px;">
            <tr>
              <td style="padding:32px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#18181b;">
                <p style="margin:0 0 8px;font-size:13px;color:#71717a;">${escapeHtml(productName)}</p>
                <h1 style="margin:0 0 16px;font-size:20px;line-height:28px;font-weight:600;">Join ${escapeHtml(orgName)}</h1>
                <p style="margin:0 0 24px;font-size:15px;line-height:24px;">${escapeHtml(lead)}</p>
                <a href="${escapeHtml(url)}" style="display:inline-block;padding:10px 20px;background:#18181b;color:#ffffff;border-radius:8px;font-size:15px;font-weight:600;text-decoration:none;">Accept invitation</a>
                <p style="margin:24px 0 0;font-size:13px;line-height:20px;color:#71717a;">${escapeHtml(fine)}</p>
                <p style="margin:12px 0 0;font-size:12px;line-height:18px;color:#a1a1aa;word-break:break-all;">${escapeHtml(url)}</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, html, text };
}
