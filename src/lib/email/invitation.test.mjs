import assert from "node:assert/strict";
import { test } from "node:test";
import { escapeHtml, invitationEmail } from "./invitation.ts";

test("names the org, the role and the link in both parts", () => {
  const email = invitationEmail({
    productName: "Acme",
    orgName: "Design Team",
    role: "admin",
    url: "https://acme.app/invite/abc",
  });
  assert.equal(email.subject, "You're invited to join Design Team on Acme");
  for (const part of [email.html, email.text]) {
    assert.match(part, /Design Team/);
    assert.match(part, /an admin/);
    assert.match(part, /https:\/\/acme\.app\/invite\/abc/);
    assert.match(part, /7 days/);
  }
});

test("an org name cannot inject markup", () => {
  const email = invitationEmail({
    productName: "Acme",
    orgName: '<img src=x onerror="alert(1)">',
    role: "member",
    url: "https://acme.app/invite/abc",
  });
  assert.doesNotMatch(email.html, /<img src=x/);
  assert.match(email.html, /&lt;img src=x onerror=&quot;alert\(1\)&quot;&gt;/);
});

test("escapeHtml covers attribute quotes", () => {
  assert.equal(escapeHtml(`"'<>&`), "&quot;&#39;&lt;&gt;&amp;");
});
