"use client";

/**
 * The last boundary (the sentry slice): an error in the root layout itself,
 * where src/app/error.tsx cannot render. Reports it and shows a plain page,
 * since the layout's providers and styles are what failed.
 */
import { useEffect } from "react";
import { reportError } from "@/lib/sentry/report";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    reportError(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0 }}>
        <main style={{ textAlign: "center", padding: 24 }}>
          <h1 style={{ fontSize: 24, fontWeight: 600 }}>Something went wrong</h1>
          <p style={{ opacity: 0.7 }}>The error was reported. Try again in a moment.</p>
          <button type="button" onClick={() => reset()} style={{ padding: "8px 16px", cursor: "pointer" }}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
