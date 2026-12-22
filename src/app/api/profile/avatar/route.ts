import { NextResponse } from "next/server";
import { isServiceConfigured, requireUserAndService, uploadAvatar } from "@/lib/auth/server";
import { ApiError, errorResponse, handleApiError } from "@/lib/errors";

export const runtime = "nodejs"; // The service client holds a secret
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isServiceConfigured()) {
    return errorResponse(503, "not_configured", "Sign-in is not configured. See .env.example.");
  }
  try {
    const { user, serviceClient } = await requireUserAndService();

    const form = await request.formData();
    const file = form.get("file");

    if (!(file instanceof File)) {
      throw new ApiError(400, "invalid_file", "Invalid request: expected a file field named 'file'");
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const objectPath = `${user.id}/avatar/${Date.now()}-${safeName}`;

    // The provider's file storage: Supabase Storage, or the storage slice.
    const avatarUrl = await uploadAvatar(serviceClient, objectPath, file);

    // Update profile row
    const { data: updated, error: updateError } = await serviceClient
      .from("profiles")
      .update({ avatar_url: avatarUrl })
      .eq("id", user.id)
      .select("avatar_url, username, bio")
      .single();

    if (updateError) {
      throw new ApiError(
        500,
        "profile_update_failed",
        `Failed to update profile with avatar: ${updateError.message}`,
      );
    }

    return NextResponse.json(
      { profile: updated, avatar_url: avatarUrl, path: objectPath },
      { status: 200 },
    );
  } catch (err) {
    return handleApiError(err);
  }
}
