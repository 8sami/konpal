/**
 * Report an error that a boundary caught (src/app/error.tsx,
 * src/app/global-error.tsx) or that code handled but wants seen. Errors
 * nobody catches are reported by Sentry itself; without a DSN this does
 * nothing, and the SDK is not even loaded (the error boundaries ship with
 * every page, so a static import would put Sentry in every first load).
 */
export function reportError(error: unknown, context?: Record<string, string | number | boolean>): void {
  if (!process.env.NEXT_PUBLIC_SENTRY_DSN) return;
  void import("@sentry/nextjs").then((Sentry) => {
    Sentry.captureException(error, context ? { extra: context } : undefined);
  });
}
