// What the sentry slice strips from every event before it leaves the app.
import assert from "node:assert/strict";
import { test } from "node:test";
import { scrub } from "./options.ts";

test("cookies, auth headers, bodies and query strings are removed", () => {
  const event = scrub({
    request: {
      url: "https://app.example.com/auth/update-password?token=abc",
      cookies: { "better-auth.session_token": "SECRET" },
      data: { password: "hunter2" },
      query_string: "token=abc",
      headers: { cookie: "a=b", Authorization: "Bearer x", "x-api-key": "k", "user-agent": "UA", referer: "https://app.example.com/invite/tok123?x=1" },
    },
    user: { id: "u1", email: "ada@example.com", ip_address: "1.2.3.4" },
  });
  assert.equal(event.request.cookies, undefined);
  assert.equal(event.request.data, undefined);
  assert.equal(event.request.query_string, undefined);
  assert.equal(event.request.url, "https://app.example.com/auth/update-password");
  assert.deepEqual(event.request.headers, { "user-agent": "UA", referer: "https://app.example.com/invite/[token]" });
  assert.deepEqual(event.user, { id: "u1" });
});

test("invitation tokens are cut out of URLs and transaction names", () => {
  const event = scrub({ transaction: "/invite/tok123", request: { url: "https://app.example.com/hu/invite/tok123" } });
  assert.equal(event.transaction, "/invite/[token]");
  assert.equal(event.request.url, "https://app.example.com/hu/invite/[token]");
});

test("an event without a request or user passes through", () => {
  assert.deepEqual(scrub({ message: "x" }), { message: "x" });
});

test("URLs in span attributes lose their query and tokens", () => {
  const event = scrub({
    type: "transaction",
    contexts: { trace: { data: { "http.target": "/api/boom?token=abc", "url.query": "token=abc", "http.method": "GET" } } },
    spans: [{ data: { "url.full": "https://app.example.com/invite/tok?x=1" } }],
  });
  assert.deepEqual(event.contexts.trace.data, { "http.target": "/api/boom", "http.method": "GET" });
  assert.equal(event.spans[0].data["url.full"], "https://app.example.com/invite/[token]");
});

test("span descriptions lose tokens and queries, SQL placeholders stay", () => {
  const event = scrub({
    spans: [{ description: "GET /invite/tok999?x=1" }, { description: "select * from organizations where id = ?" }],
  });
  assert.equal(event.spans[0].description, "GET /invite/[token]");
  assert.equal(event.spans[1].description, "select * from organizations where id = ?");
});
