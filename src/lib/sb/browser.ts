"use client";

import { createClient } from "./client";
import { isSupabaseConfigured } from "./config";

/**
 * The auth slice's browser side on Supabase, reached through
 * `@/lib/auth/client`. The better-auth provider exports the same functions
 * from `src/lib/better-auth/browser.ts`. Each resolves to an error message, or
 * null on success, so the forms never see a provider's own error type.
 */

type Outcome = Promise<string | null>;

export async function signIn(email: string, password: string): Outcome {
  const { error } = await createClient().auth.signInWithPassword({ email, password });
  return error ? error.message : null;
}

/** `next` is where the confirmation email brings the person back to. */
export async function signUp(email: string, password: string, next: string): Outcome {
  const { error } = await createClient().auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${window.location.origin}${next}` },
  });
  return error ? error.message : null;
}

/**
 * Emails a reset link that lands on /auth/update-password. That URL must be in
 * the project's redirect URLs (Supabase dashboard, Authentication, URL
 * configuration).
 */
export async function requestPasswordReset(email: string): Outcome {
  const { error } = await createClient().auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/auth/update-password`,
  });
  return error ? error.message : null;
}

/** Sets a new password on /auth/update-password, where the reset link signed the person in. */
export async function updatePassword(password: string): Outcome {
  const { error } = await createClient().auth.updateUser({ password });
  return error ? error.message : null;
}

export async function signOut(): Promise<void> {
  if (isSupabaseConfigured()) await createClient().auth.signOut();
}

/** Whether this browser holds a session; no network call. */
export async function hasSession(): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;
  const { data } = await createClient().auth.getSession();
  return Boolean(data.session);
}

/** What changed: someone signed in (or switched account), signed out, or anything else (a token refresh). */
export type AuthChange = "signed-in" | "signed-out" | "other";

/** Calls `onChange` when the session changes. Returns the unsubscribe function. */
export function onAuthChange(onChange: (change: AuthChange) => void): () => void {
  if (!isSupabaseConfigured()) return () => {};
  const { data } = createClient().auth.onAuthStateChange((event) =>
    onChange(event === "SIGNED_IN" ? "signed-in" : event === "SIGNED_OUT" ? "signed-out" : "other"),
  );
  return () => data.subscription.unsubscribe();
}
