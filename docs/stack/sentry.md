# Error monitoring

The `sentry` slice reports errors to [Sentry](https://sentry.io): uncaught
errors and traces in the browser, on the server and on the edge, and the
errors the app's error boundaries catch.

```bash
node scripts/scaffold.mjs --surfaces landing,dashboard --slices sentry --out ../my-app
```

## Setting it up

Create a Next.js project in Sentry and copy its DSN (Project Settings →
Client Keys). The DSN is public by design:

```bash
NEXT_PUBLIC_SENTRY_DSN=https://...@o0.ingest.sentry.io/0
```

For stack traces that read as your source rather than minified bundles, also
set these at build time (in Vercel: Production and Preview). The auth token
is an Organization Token, or a personal one with `project:releases`:

```bash
SENTRY_AUTH_TOKEN=sntrys_...
SENTRY_ORG=your-org
SENTRY_PROJECT=your-project
```

Without the DSN the SDK is disabled and sends nothing; without the token the
build skips the source map upload. Either way the app builds and runs.

## What is reported

| Where | How |
| --- | --- |
| Browser | `src/instrumentation-client.ts`: uncaught errors, unhandled rejections, page loads and navigations |
| Server and edge | `src/instrumentation.ts`: `onRequestError` for Server Components, route handlers, server actions and `src/proxy.ts` |
| Error boundaries | `src/app/error.tsx` and `src/app/global-error.tsx` call `reportError()` |
| Your code | `reportError(error, context)` from `src/lib/sentry/report.ts` for an error you handle but want seen |

All three runtimes start from `sentryOptions()` in `src/lib/sentry/options.ts`.

## Privacy defaults

- Nothing that identifies or signs someone in: `dataCollection` turns off
  user fields, cookies, query strings and bodies, and `scrub()` in
  `options.ts` runs last on every event and transaction, removing cookie and
  auth headers, query strings, and invitation tokens from URLs, span
  attributes and span descriptions. `options.test.mjs` pins that down; it
  was checked against a real build, where the SDK's own defaults still sent
  the session cookie.
- Session replay is off. `NEXT_PUBLIC_SENTRY_REPLAY=1` turns it on for
  sessions that hit an error only, with all text, inputs and media masked.
- Traces: every one in development, a tenth in production
  (`NEXT_PUBLIC_SENTRY_TRACES_SAMPLE_RATE` to change it).
- The build sends no telemetry to Sentry (`telemetry: false`).

Never put emails, tokens or request bodies in `reportError`'s context. Name
Sentry as a processor in the privacy policy when the slice is on.

## Agents

Sentry's MCP server lets an agent read the app's issues, stack traces and
traces. Point Claude at it alongside this repo and ask it to fix what broke.
