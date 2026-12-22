/**
 * Sign in, sign up, reset, sign out and session changes in the browser.
 * Re-exports the chosen provider; see src/lib/auth/config.ts.
 */
export {
  type AuthChange,
  hasSession,
  onAuthChange,
  requestPasswordReset,
  signIn,
  signOut,
  signUp,
  updatePassword,
} from "@/lib/sb/browser";
