import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { Buffer } from "node:buffer";
import { currentAgent } from "@/lib/auth/agent";
import { ApiError } from "@/lib/errors";
import { isSupabaseConfigured, supabaseSecretKey } from "./config";
import { createClient as createServerSupabase } from "./server";

/**
 * The auth slice's server side on Supabase (server-only), reached through
 * `@/lib/auth/server`. The better-auth provider exports the same names from
 * `src/lib/better-auth/session.ts`; the scaffolder points the facade at
 * whichever provider a composition chose.
 *
 * Reads and writes go through a service-role client: RLS is enabled with no
 * member policies, so ownership is enforced in application code by filtering
 * on the user id (and org guards in src/lib/orgs/server.ts).
 */

/** The signed-in person, the same shape on every provider. */
export interface AuthUser {
  id: string;
  email: string | null;
  emailConfirmed: boolean;
}

/** A service-role client, created per call so a rotated key is never held. */
export function createServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = supabaseSecretKey();
  if (!isSupabaseConfigured() || !url || !key) return null;
  return createSupabaseClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export type ServiceClient = NonNullable<ReturnType<typeof createServiceClient>>;

/** Whether server code can read and write the database (sign-in on, secret key set). */
export function isServiceConfigured(): boolean {
  return isSupabaseConfigured() && Boolean(supabaseSecretKey());
}

/**
 * The signed-in user's id from the session, verified without a network call
 * (getClaims checks the JWT locally), or null. Null in demo mode too.
 */
export async function sessionUserId(): Promise<string | null> {
  if (!isSupabaseConfigured()) return null;
  // An assistant's tool call (src/lib/auth/agent.ts) acts as the person who approved it.
  const agent = currentAgent();
  if (agent) return agent.user.id;
  const supabase = await createServerSupabase();
  const { data } = await supabase.auth.getClaims();
  return typeof data?.claims?.sub === "string" ? data.claims.sub : null;
}

/** The signed-in user, checked with Supabase Auth, or null (also in demo mode). */
export async function getSessionUser(): Promise<AuthUser | null> {
  if (!isSupabaseConfigured()) return null;
  const agent = currentAgent();
  if (agent) return agent.user;
  const supabase = await createServerSupabase();
  const { data } = await supabase.auth.getUser();
  const user = data.user;
  if (!user) return null;
  return { id: user.id, email: user.email ?? null, emailConfirmed: Boolean(user.email_confirmed_at) };
}

/** Resolves the signed-in user and a service-role client, or throws ApiError. */
export async function requireUserAndService(): Promise<{ user: AuthUser; serviceClient: ServiceClient }> {
  const agent = currentAgent();
  if (agent) {
    const serviceClient = createServiceClient();
    if (!serviceClient) {
      throw new ApiError(503, "not_configured", "Supabase is not configured. See .env.example.");
    }
    return { user: agent.user, serviceClient };
  }

  const supabase = await createServerSupabase();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError && userError.name !== "AuthSessionMissingError") {
    throw new ApiError(401, "auth_failed", `Failed to resolve current user: ${userError.message}`);
  }
  if (!user) {
    throw new ApiError(401, "unauthorized", "Unauthorized");
  }

  const serviceClient = createServiceClient();
  if (!serviceClient) {
    throw new ApiError(503, "not_configured", "Supabase is not configured. See .env.example.");
  }

  return {
    user: { id: user.id, email: user.email ?? null, emailConfirmed: Boolean(user.email_confirmed_at) },
    serviceClient,
  };
}

/** Fetches the user's global role id and rank; role errors never block the profile. */
export async function fetchRole(serviceClient: ServiceClient, userId: string) {
  const { data: roleRow, error: roleError } = await serviceClient
    .from("user_global_roles")
    .select("role_id")
    .eq("user_id", userId)
    .maybeSingle();

  const roleId = roleError ? null : (roleRow?.role_id ?? null);

  let roleRank: number | null = null;
  if (roleId) {
    const { data: rolesRow, error: rolesErr } = await serviceClient
      .from("roles")
      .select("rank")
      .eq("id", roleId)
      .maybeSingle();
    roleRank = rolesErr ? null : (rolesRow?.rank ?? null);
  }

  return { roleId, roleRank };
}

/**
 * Stores a user's avatar and returns its public URL: the `profiles` bucket in
 * Supabase Storage (created by supabase/init.sql).
 */
export async function uploadAvatar(
  serviceClient: ServiceClient,
  objectPath: string,
  file: File,
): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());
  const ext = file.name.split(".").pop()?.toLowerCase();
  const { error } = await serviceClient.storage.from("profiles").upload(objectPath, buffer, {
    cacheControl: "3600",
    upsert: true,
    contentType:
      file.type || (ext === "png" ? "image/png" : ext === "jpg" || ext === "jpeg" ? "image/jpeg" : undefined),
  });
  if (error) throw new ApiError(500, "upload_failed", `Failed to upload avatar: ${error.message}`);
  return serviceClient.storage.from("profiles").getPublicUrl(objectPath).data.publicUrl;
}
