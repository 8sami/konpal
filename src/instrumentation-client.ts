/**
 * Sentry in the browser (the sentry slice): uncaught errors, unhandled
 * rejections and page-load and navigation traces. Off until
 * NEXT_PUBLIC_SENTRY_DSN is set. Session replay is opt-in
 * (NEXT_PUBLIC_SENTRY_REPLAY=1): it records what people see, with all text,
 * inputs and media masked, and only for sessions that hit an error.
 *
 * The SDK is imported on demand: without a DSN at build time the branch
 * below is dropped and no Sentry code ships to the browser at all; with one
 * it loads as its own chunk instead of weighing on every page's first load.
 */
import { sentryOptions } from "./lib/sentry/options";

type SentryModule = typeof import("@sentry/nextjs");

let sentry: SentryModule | undefined;

if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
  const replay = process.env.NEXT_PUBLIC_SENTRY_REPLAY === "1";
  void import("@sentry/nextjs").then((Sentry) => {
    Sentry.init({
      ...sentryOptions(),
      integrations: replay
        ? [Sentry.replayIntegration({ maskAllText: true, maskAllInputs: true, blockAllMedia: true })]
        : [],
      replaysSessionSampleRate: 0,
      replaysOnErrorSampleRate: replay ? 1 : 0,
    });
    sentry = Sentry;
  });
}

export function onRouterTransitionStart(...args: Parameters<SentryModule["captureRouterTransitionStart"]>): void {
  sentry?.captureRouterTransitionStart(...args);
}
