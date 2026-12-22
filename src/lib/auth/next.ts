/**
 * Where to go after signing in. Client-safe.
 *
 * `/auth?next=/invite/…` sends someone back to the page that asked them to
 * sign in. Only a same-site path is honoured: an absolute URL, a
 * protocol-relative `//host` or a backslash trick would make the sign-in page
 * an open redirect, so anything that is not a plain `/path` falls back. So
 * does any control character: the URL parser drops tabs and newlines, which
 * turns `/<tab>/evil.example` into `//evil.example`. What passes is resolved
 * against a placeholder origin and kept only if it stays on that origin.
 */
export function safeNextPath(value: string | null | undefined, fallback = "/app"): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\") || hasControl(value)) {
    return fallback;
  }
  try {
    const url = new URL(value, SAME_ORIGIN);
    return url.origin === SAME_ORIGIN ? `${url.pathname}${url.search}${url.hash}` : fallback;
  } catch {
    return fallback;
  }
}

const SAME_ORIGIN = "https://same-origin.invalid";

/** C0 controls and DEL, which the URL parser strips or rejects. */
function hasControl(value: string): boolean {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f) return true;
  }
  return false;
}

/** The `next` parameter of the current page, read without `useSearchParams`. */
export function nextFromLocation(fallback = "/app"): string {
  if (typeof window === "undefined") return fallback;
  return safeNextPath(new URLSearchParams(window.location.search).get("next"), fallback);
}
