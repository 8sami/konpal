/**
 * Who is signed in, and the service client org, billing and API code read and
 * write through (server-only). Re-exports the chosen provider; see
 * src/lib/auth/config.ts.
 */
export {
  type AuthUser,
  type ServiceClient,
  createServiceClient,
  fetchRole,
  getSessionUser,
  isServiceConfigured,
  requireUserAndService,
  sessionUserId,
  uploadAvatar,
} from "@/lib/sb/session";
