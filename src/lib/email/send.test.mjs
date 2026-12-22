import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { sendEmail } from "./send.ts";

const message = { to: "ada@example.com", subject: "Hi", html: "<p>Hi</p>", text: "Hi" };
const realFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = realFetch;
  Reflect.deleteProperty(process.env, "RESEND_API_KEY");
  Reflect.deleteProperty(process.env, "EMAIL_FROM");
});

test("without a key nothing is sent", async () => {
  globalThis.fetch = () => assert.fail("fetch must not be called");
  const result = await sendEmail(message);
  assert.equal(result.ok, false);
});

test("posts to Resend with the key, sender and idempotency key", async () => {
  process.env.RESEND_API_KEY = "re_test";
  process.env.EMAIL_FROM = "Acme <hello@acme.com>";
  let seen;
  globalThis.fetch = async (url, init) => {
    seen = { url, init };
    return new Response(JSON.stringify({ id: "email_1" }), { status: 200 });
  };
  const result = await sendEmail({ ...message, idempotencyKey: "invitation-1" });
  assert.deepEqual(result, { ok: true, id: "email_1" });
  assert.equal(seen.url, "https://api.resend.com/emails");
  assert.equal(seen.init.headers.Authorization, "Bearer re_test");
  assert.equal(seen.init.headers["Idempotency-Key"], "invitation-1");
  assert.equal(JSON.parse(seen.init.body).from, "Acme <hello@acme.com>");
});

test("a refusal comes back as a result, not a throw", async () => {
  process.env.RESEND_API_KEY = "re_test";
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ message: "The domain is not verified" }), { status: 403 });
  assert.deepEqual(await sendEmail(message), { ok: false, error: "The domain is not verified" });
});
