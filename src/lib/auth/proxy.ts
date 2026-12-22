/**
 * The auth slice's step of src/proxy.ts: rate limiting, session refresh and
 * route gating. Re-exports the chosen provider; see src/lib/auth/config.ts.
 */
export { type ProxyRoute, authProxy, hasSessionCookie } from "@/lib/sb/proxy";
