/**
 * The options every Sentry runtime starts with (the sentry slice): the
 * browser (src/instrumentation-client.ts), Node and the edge
 * (src/instrumentation.ts). One place, so the three never drift apart.
 *
 * Off until NEXT_PUBLIC_SENTRY_DSN is set: `enabled` is false and the SDK
 * sends nothing. Defaults keep people out of events: no user fields, IP
 * addresses, cookies, auth headers, query strings or bodies, invitation and
 * reset tokens cut out of URLs, and no session replay unless
 * NEXT_PUBLIC_SENTRY_REPLAY is "1" at build time. `scrub` runs last on
 * every event, so a default that changes in a later SDK cannot leak a
 * session cookie.
 */
import type { BrowserOptions, Event } from "@sentry/nextjs";

export const SENTRY_DSN = process.env.NEXT_PUBLIC_SENTRY_DSN || undefined;

/** NEXT_PUBLIC_SENTRY_TRACES_SAMPLE_RATE, or all traces in development and a tenth in production. */
function tracesSampleRate(): number {
  const set = Number(process.env.NEXT_PUBLIC_SENTRY_TRACES_SAMPLE_RATE);
  if (process.env.NEXT_PUBLIC_SENTRY_TRACES_SAMPLE_RATE && Number.isFinite(set)) {
    return Math.min(1, Math.max(0, set));
  }
  return process.env.NODE_ENV === "development" ? 1 : 0.1;
}

const SECRET_HEADERS = /^(cookie|set-cookie|authorization|proxy-authorization|x-api-key|x-cron-secret)$/i;

const URL_ATTRIBUTES = /^(http\.(target|url|route)|url\.(full|path)|next\.span_name|sentry\.op)$/;

/** Paths that carry a secret in a segment: invitation links. */
const maskPath = (url: string) => url.replace(/\/invite\/[^/?#]+/g, "/invite/[token]").replace(/[?#].*$/, "");

/** Span descriptions: "GET /invite/abc?x=1" loses token and query; SQL keeps its "?" placeholders. */
const maskDescription = (text: string) =>
  text.replace(/\/invite\/[^/?#\s]+/g, "/invite/[token]").replace(/^([A-Z]+ [^\s?]*)\?\S*/, "$1");

/** Removes what could identify or authenticate someone. Exported for the test. */
export function scrub<T extends Event>(event: T): T {
  const request = event.request;
  if (request) {
    Reflect.deleteProperty(request, "cookies");
    Reflect.deleteProperty(request, "data");
    Reflect.deleteProperty(request, "query_string");
    if (request.url) request.url = maskPath(request.url);
    if (request.headers) {
      for (const name of Object.keys(request.headers)) {
        if (SECRET_HEADERS.test(name)) delete request.headers[name];
      }
      if (request.headers.Referer) request.headers.Referer = maskPath(request.headers.Referer);
      if (request.headers.referer) request.headers.referer = maskPath(request.headers.referer);
    }
  }
  // Span attributes on transactions carry the URL again (http.target, url.full).
  const attributeSets = [event.contexts?.trace?.data, ...(event.spans ?? []).map((span) => span.data)];
  for (const data of attributeSets) {
    if (!data) continue;
    for (const key of Object.keys(data)) {
      const value = data[key];
      if (key === "url.query" || key === "http.query") delete data[key];
      else if (typeof value === "string" && URL_ATTRIBUTES.test(key)) data[key] = maskPath(value);
    }
  }
  for (const span of [event.contexts?.trace, ...(event.spans ?? [])]) {
    if (span && typeof span.description === "string") span.description = maskDescription(span.description);
  }
  if (event.user) event.user = event.user.id ? { id: event.user.id } : undefined;
  if (typeof event.transaction === "string") event.transaction = maskPath(event.transaction);
  return event;
}

export function sentryOptions(): BrowserOptions {
  return {
    dsn: SENTRY_DSN,
    enabled: Boolean(SENTRY_DSN),
    environment: process.env.NEXT_PUBLIC_VERCEL_ENV || process.env.NODE_ENV,
    tracesSampleRate: tracesSampleRate(),
    dataCollection: {
      userInfo: false,
      cookies: false,
      httpHeaders: { request: { deny: ["cookie", "authorization", "x-api-key"] }, response: false },
      httpBodies: [],
      urlQueryParams: false,
    },
    beforeSend: scrub,
    beforeSendTransaction: scrub,
    enableLogs: true,
  };
}
