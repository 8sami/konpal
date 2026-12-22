import { AppMascot } from "@/components/AppMascot";
import { listUserOrganizations } from "@/lib/orgs/server";
import { DEMO_ORG_SLUG, orgPath } from "@/lib/orgs/types";
import { isAuthConfigured } from "@/lib/auth/config";
import { EmptyState } from "@once-ui-system/core";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

/**
 * `/app` — where a fresh sign-in lands, before anyone knows which tenant
 * they belong to.
 *
 * It resolves the user's organizations (creating their personal one on the
 * way, if this is their first authenticated request) and re-routes to the
 * first. Nothing renders here in the normal case; the org's own home is at
 * `/app/<slug>`.
 */
export default async function AppIndex({ searchParams }: { searchParams: Promise<{ settings?: string }> }) {
  // `?settings=` (Account settings, from the old /profile link) rides along.
  const { settings } = await searchParams;
  const keep = settings ? `?settings=${encodeURIComponent(settings)}` : "";
  // Demo mode: there is no database to ask, and the product shell renders
  // its sample data for any slug.
  if (!isAuthConfigured()) redirect(orgPath(DEMO_ORG_SLUG) + keep);

  const result = await listUserOrganizations();

  if (result.ok && result.organizations.length > 0) {
    redirect(orgPath(result.organizations[0].slug) + keep);
  }
  if (!result.ok && result.status === 401) {
    redirect("/auth");
  }

  // Everything above either redirected or failed for a reason worth showing.
  return (
    <EmptyState
      size="l"
      visual={<AppMascot size="l" />}
      titleAs="h1"
      title="No workspace yet"
      description={result.ok ? "You are not a member of any organization." : result.error}
    />
  );
}
