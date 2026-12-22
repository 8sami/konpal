/**
 * Sentry on the server and the edge (the sentry slice). Next.js runs
 * register() once per runtime at start-up; onRequestError reports errors
 * from Server Components, route handlers, server actions and src/proxy.ts.
 * Off until NEXT_PUBLIC_SENTRY_DSN is set.
 */
import * as Sentry from "@sentry/nextjs";
import { sentryOptions } from "./lib/sentry/options";

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs" || process.env.NEXT_RUNTIME === "edge") {
    Sentry.init(sentryOptions());
  }
}

export const onRequestError = Sentry.captureRequestError;
