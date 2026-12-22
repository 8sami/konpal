import assert from "node:assert/strict";
import { test } from "node:test";
import { safeNextPath } from "./next.ts";

test("same-site paths pass", () => {
  assert.equal(safeNextPath("/invite/abc?x=1"), "/invite/abc?x=1");
});

test("anything that could leave the site falls back", () => {
  for (const bad of [
    null,
    "",
    "https://evil.example",
    "//evil.example",
    "/\\evil.example",
    "app",
    // The URL parser drops tabs and newlines: each of these resolves to //evil.example.
    "/\t/evil.example",
    "/\n/evil.example",
    "/\r/evil.example",
    "\t//evil.example",
    "/\u0000/evil.example",
  ]) {
    assert.equal(safeNextPath(bad), "/app", String(bad));
  }
});

test("what passes stays a path on this site", () => {
  assert.equal(safeNextPath("/a/../invite?x=1#top"), "/invite?x=1#top");
  assert.equal(safeNextPath(decodeURIComponent("/%09/evil.example"), "/home"), "/home");
  // Percent-encoded controls stay encoded, so they are a harmless path segment.
  assert.equal(safeNextPath("/%09/evil.example"), "/%09/evil.example");
});
