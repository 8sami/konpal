import { getSessionUser, isServiceConfigured, requireUserAndService } from "@/lib/auth/server";
import { ApiError, handleApiError } from "@/lib/errors";
import { isAudienceConfigured, joinAudience, leaveAudience } from "@/lib/newsletter-audience";
import { NEWSLETTER_OPT_IN_COOKIE } from "@/lib/newsletter-copy";
import { NextResponse } from "next/server";

export const runtime = "nodejs"; // The audience token and the service client are secrets
export const dynamic = "force-dynamic";

const SOURCE = "/auth";

/**
 * GET: whether the newsletter can be offered, and, signed in, whether this
 * person is subscribed. Signed out (the sign-up form) it answers availability only.
 */
export async function GET() {
  const available = isAudienceConfigured() && isServiceConfigured();
  if (!available) return NextResponse.json({ available: false, subscribed: false });
  try {
    const user = await getSessionUser();
    if (!user) return NextResponse.json({ available: true, subscribed: false });
    const { serviceClient } = await requireUserAndService();
    const { data } = await serviceClient
      .from("profiles")
      .select("newsletter")
      .eq("id", user.id)
      .maybeSingle();
    return NextResponse.json({ available: true, subscribed: data?.newsletter === true });
  } catch (err) {
    return handleApiError(err);
  }
}

/** PUT { subscribed }: the Account settings switch. */
export async function PUT(request: Request) {
  try {
    if (!isAudienceConfigured())
      throw new ApiError(503, "not_configured", "The newsletter is not configured.");
    const body = await request.json().catch(() => ({}));
    if (typeof body.subscribed !== "boolean") {
      throw new ApiError(400, "invalid_fields", "Send { subscribed: true | false }.");
    }
    const subscribed = await save(body.subscribed, "/app?settings=email");
    return NextResponse.json({ subscribed });
  } catch (err) {
    return handleApiError(err);
  }
}

/**
 * POST: settles a sign-up opt-in. The dashboard calls it while the sign-up
 * cookie is set; it subscribes only an address that is confirmed, then clears
 * the cookie. Unconfirmed, it leaves the cookie for the next visit.
 */
export async function POST(request: Request) {
  try {
    const optedIn = request.headers.get("cookie")?.includes(`${NEWSLETTER_OPT_IN_COOKIE}=1`);
    if (!optedIn || !isAudienceConfigured()) return clear(NextResponse.json({ subscribed: false }));
    const user = await getSessionUser();
    if (!user?.emailConfirmed) return NextResponse.json({ subscribed: false, waiting: true });
    const subscribed = await save(true, SOURCE);
    return clear(NextResponse.json({ subscribed }));
  } catch (err) {
    return handleApiError(err);
  }
}

async function save(subscribed: boolean, sourcePath: string): Promise<boolean> {
  const { user, serviceClient } = await requireUserAndService();
  if (!user.email) throw new ApiError(400, "no_email", "This account has no email address.");
  if (subscribed && !user.emailConfirmed) {
    throw new ApiError(403, "email_unconfirmed", "Confirm your email address first.");
  }
  if (subscribed) await joinAudience(user.email, sourcePath);
  else await leaveAudience(user.email);
  const { error } = await serviceClient
    .from("profiles")
    .update({ newsletter: subscribed })
    .eq("id", user.id);
  if (error) throw new ApiError(500, "profile_update_failed", `Failed to save: ${error.message}`);
  return subscribed;
}

function clear(response: NextResponse) {
  response.cookies.delete(NEWSLETTER_OPT_IN_COOKIE);
  return response;
}
