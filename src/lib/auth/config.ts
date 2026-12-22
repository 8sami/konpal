/**
 * Whether sign-in is on (client-safe). One of the four files of the auth
 * slice's provider-neutral facade (config, server, client, proxy): the rest of
 * the app imports these and never a provider directly. Each re-exports the
 * chosen provider, `src/lib/sb` (Supabase, the default) or
 * `src/lib/better-auth`; the scaffolder rewrites this one line when a
 * composition picks the other. See docs/composition/better-auth.md.
 */
export { AUTH_PROVIDER, AUTH_SETUP_HINT, isAuthConfigured, isRateLimitConfigured } from "@/lib/sb/config";
