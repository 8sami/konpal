import { NextResponse, type NextRequest } from "next/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { errorResponse } from "@/lib/errors";
import { updateSession, type ProxyRoute } from "@/lib/sb/middleware";
import { isRateLimitConfigured } from "@/lib/sb/config";

// Lazy so a missing Upstash config disables rate limiting instead of
// throwing on module load (Redis.fromEnv() requires the env vars).
let ratelimit: Ratelimit | null = null;
function getRatelimit(): Ratelimit | null {
  if (!isRateLimitConfigured()) return null;
  if (!ratelimit) {
    ratelimit = new Ratelimit({
      redis: Redis.fromEnv(), // UPSTASH_REDIS_REST_* or Vercel's KV_REST_API_*
      limiter: Ratelimit.slidingWindow(30, "1 m"), // 30 req/min per key
    });
  }
  return ratelimit;
}

/**
 * The auth slice's step of src/proxy.ts: rate limiting, then the Supabase
 * session refresh and route gating. `route` is the page the request renders
 * and how to let it through; a step before this one (the i18n slice's) passes
 * the page a language URL maps onto.
 */
export async function authProxy(
  request: NextRequest,
  route: ProxyRoute = {
    pathname: request.nextUrl.pathname,
    pass: () => NextResponse.next({ request }),
  },
) {
  const limiter = getRatelimit();
  if (!limiter) return updateSession(request, route);

  // Determine a stable per-client key: prefer x-forwarded-for, fall back
  // through proxy headers, finally localhost
  const xff = request.headers.get("x-forwarded-for");
  const ip =
    xff?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    request.headers.get("cf-connecting-ip") ||
    "127.0.0.1";

  // The rate-limit check and the Supabase session refresh are each a network
  // round trip, so they run side by side instead of one after the other; the
  // limit's answer still decides the response.
  const [{ success, remaining, limit, reset }, res] = await Promise.all([
    limiter.limit(`ip:${ip}:${route.pathname}`),
    updateSession(request, route),
  ]);

  if (!success) {
    const retry = Math.max(1, Math.ceil((reset - Date.now()) / 1000));
    // Same { error: { code, message } } contract the route handlers use —
    // a client must not need a special case for the one refusal that comes
    // from the proxy rather than from a handler.
    const refused = errorResponse(429, "rate_limited", "Too many requests. Try again shortly.");
    refused.headers.set("retry-after", String(retry));
    refused.headers.set("x-ratelimit-limit", String(limit));
    refused.headers.set("x-ratelimit-remaining", "0");
    // The refresh above already ran, and Supabase's refresh tokens are single
    // use: drop its new cookies and the browser is left holding a spent token,
    // which signs the person out. Carry them onto the refusal.
    for (const cookie of res.cookies.getAll()) refused.cookies.set(cookie);
    return refused;
  }

  // Attach rate-limit headers for observability
  res.headers.set("x-ratelimit-limit", String(limit));
  res.headers.set("x-ratelimit-remaining", String(remaining));
  return res;
}
export type { ProxyRoute } from "./middleware";

/**
 * Whether the request carries a Supabase session cookie: presence only, no
 * network call, so a cookie can be stale. For decisions a page then checks
 * against the session itself (the dashboard's `/`, src/app/(product)).
 */
export function hasSessionCookie(request: NextRequest): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url || !URL.canParse(url)) return false;
  // supabase-js's default storage key; @supabase/ssr splits a long one into `.0`, `.1`.
  const key = `sb-${new URL(url).hostname.split(".")[0]}-auth-token`;
  return request.cookies.getAll().some(({ name }) => name === key || name.startsWith(`${key}.`));
}
