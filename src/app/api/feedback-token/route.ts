import { NextResponse } from "next/server";
import { isFeedbackConfigured, mintFeedbackToken } from "@/lib/feedback/chirio";
import { isAuthConfigured } from "@/lib/auth/config";
import { createServiceClient, getSessionUser } from "@/lib/auth/server";

export const dynamic = "force-dynamic";

const noStore = { "cache-control": "no-store" };

/**
 * GET /api/feedback-token: the widget's token for the signed-in user, so their
 * bug reports and ideas arrive on the app's Chirio board under their name and
 * email. Without a token (demo mode, or Chirio unreachable) the widget still
 * works and asks the visitor for an email, if the board allows that.
 */
export async function GET() {
  if (!isFeedbackConfigured() || !isAuthConfigured()) {
    return NextResponse.json({ token: null }, { headers: noStore });
  }
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: noStore });

  // The profile is the user's own row; a missing one falls back to the email.
  const service = createServiceClient();
  const { data: profile } = service
    ? await service.from("profiles").select("username, avatar_url").eq("id", user.id).maybeSingle()
    : { data: null };
  const name = profile?.username || user.email?.split("@")[0] || "User";
  const avatar =
    typeof profile?.avatar_url === "string" && profile.avatar_url.startsWith("https://")
      ? profile.avatar_url
      : undefined;

  try {
    const token = await mintFeedbackToken({
      id: user.id,
      name: String(name),
      ...(user.email ? { email: user.email } : {}),
      ...(avatar ? { avatar } : {}),
    });
    return NextResponse.json({ token }, { headers: noStore });
  } catch (err) {
    console.error("[feedback] token", err);
    return NextResponse.json({ token: null }, { status: 502, headers: noStore });
  }
}
