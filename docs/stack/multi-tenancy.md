# Multi-tenancy

Stack apps are multi-tenant natively: every user belongs to at least one
organization, and org-scoped routes live under `/app/[org]/`. This page is the
pattern the whole fleet should follow — it is extracted from Aveiro, which has
run tenancy in production the longest, not invented here.

Added by the `orgs` slice:

```bash
node scripts/scaffold.mjs --surfaces landing,dashboard --slices orgs --out ../my-app
```

`orgs` requires `auth`, and the scaffolder resolves that transitively, so you
never have to name both.

## The URL

```
/app                      resolves the caller's default org and re-routes
/app/acme                 the org's home
/app/acme/analytics
/app/acme/users
/app/acme/settings        about the tenant
/profile                  about the person — deliberately outside /app
```

`/app` is where a fresh sign-in lands, before anybody knows which tenant they
belong to — it creates the personal organization if this is the first
authenticated request, then re-routes. Under it, `src/app/(product)/app/[org]/
layout.tsx` is the gate: one `requireOrg` for every page in the segment.

The proxy (`src/lib/auth/proxy.ts`, the provider's step) protects the `/app` prefix, but note
what that does and does not do. It answers *is there a session*; it cannot
answer *does this session belong in this organization*, because that needs the
database. Both questions have to be asked, in those two places.

**The tenant sits under `/app/`, not at the root.** Aveiro puts it at the root
(`/[organizationId]/sites`) and that is right for a single-purpose product. A
composed app cannot: its root is shared with every surface it was scaffolded
with — `/docs`, `/store`, `/studio`, `/journal`. Next resolves static segments
before dynamic ones, so an organization slugged `store` would be shadowed by
the store surface, and — worse — adding that surface *later* would silently
break a tenant that already existed. A reserved-slug list cannot fix this,
because the reserved set changes when the composition does. One dedicated
segment removes the whole class of problem.

**Slugs, not UUIDs.** Aveiro's URLs carry 36 characters of row identifier, and
it needs them: at the root, `isUuid(segment)` is what cheaply distinguishes a
real org from a crawler asking for `/.well-known/…` before any database
roundtrip. Under `/app/` nothing else can land, so the shape check is not
load-bearing and slugs are free.

## Schema

`supabase/orgs.sql` — two tables, run after `init.sql`.

- `organizations` — `id`, `slug` (unique, check-constrained to a URL segment),
  `name`, `personal`, `created_by`, `created_at`.
- `organization_members` — `(organization_id, user_id)` primary key, `role`.

**`role` is a column, not a table**: `owner | admin | member`, the same three
Aveiro settled on.

**Every user has a personal organization**, created lazily on the first
authenticated request that needs one — never by a trigger on `auth.users`,
which on a shared Supabase project would fire for every other product's
sign-ups too (see "Shared Supabase projects" below). A partial unique index
allows exactly one per user.

`listUserOrganizations` creates it whenever the caller has no personal
organization — not merely when they have none at all. Once invitations exist,
a first authenticated request can arrive carrying a membership in someone
else's organization and none of the caller's own, and the invariant has to
survive that.

That rule is worth more than it looks: because no user is ever tenant-less, an
app adopting tenancy later can backfill `organization_id` on every existing row
rather than handling a null case forever.

## The access model, and why the guards are not optional

RLS is **enabled with no policies**, so Postgres refuses anon and authenticated
clients outright and the service-role client bypasses it entirely. Read that
again before writing a query: **nothing in the database scopes a row to a
tenant.** The boundary is application code and only application code, and one
missing `.eq("organization_id", …)` is a cross-tenant leak, not a bug that
shows up as an error.

So the guards are the boundary, and they are written to make the safe thing the
easy thing.

### They return a result, they never throw

```ts
type OrgGuard =
  | { ok: true; userId: string; org: Organization; role: OrgRole }
  | { ok: false; status: number; error: string };
```

An API route is then one line of handling, with no exception plumbing and
nothing to forget:

```ts
const guard = await requireOrg(slug);
if (!guard.ok) return NextResponse.json({ error: guard.error }, { status: guard.status });
```

Whatever a guard hands back, `guard.org.id` is the only value an org-scoped
query may filter on. Filtering on an id that arrived from the caller is the
leak the guards exist to prevent — so the org-scoped reads and writes in
`server.ts` take the *guard result* rather than an organization id, and there
is no signature that accepts an id no guard resolved:

```ts
const guard = await requireOrgAdmin(slug);
if (!guard.ok) return NextResponse.json({ error: guard.error }, { status: guard.status });
await renameOrganization(guard, name);   // not renameOrganization(someId, name)
```

### There is a family of them, not one

`src/lib/orgs/server.ts`:

| Guard | Admits |
| --- | --- |
| `requireOrg(slug)` | any member |
| `requireOrgRole(slug, role)` | a member holding at least `role` |
| `requireOrgAdmin(slug)` | owner or admin — members, org settings |
| `requireOrgOwner(slug)` | owner — what must not be delegated |
| `requireOrgResource(table, id, …)` | a member of whichever org owns that row |

Reading and administering are different gates, and collapsing them means every
reader is implicitly an admin until someone remembers otherwise.

### A guard resolves the parent from the child

This is the most important one, and the thing most worth copying from Aveiro.
A guard for a nested resource takes the *child's* id and looks up its owning
organization itself:

```ts
const guard = await requireOrgResource<Booking>("bookings", bookingId, {
  columns: ["id", "starts_at"],
  minimumRole: "admin",
});
if (!guard.ok) return NextResponse.json({ error: guard.error }, { status: guard.status });
// guard.org is the booking's organization — resolved here, not supplied by the caller.
```

A caller holding only a `bookingId` therefore cannot skip the tenancy check,
because there is no path to the row that does not go through the lookup. The
alternative — passing the org id alongside the child id — is a check the caller
can forget, and that is exactly how deep resource trees leak.

`table`, `idColumn` and `columns` are interpolated into the query, so they must
be literals from your own code and never anything a request carried. The shape
check in the guard is defence in depth, not sanitising.

### A non-member gets a 404, not a 403

Both "no such organization" and "not a member of it" answer `404 Organization
not found`, and the same goes for a nested resource in someone else's tenant.
A 403 would confirm a slug to anyone who guessed one, which is org enumeration.
An insufficient *role* does answer 403 — at that point the caller is already a
member, so the organization's existence is not a secret.

### Demo mode fails closed, except where there is nothing to close

With no Supabase env at all the guards answer `503`, and the `[org]` layout
renders its sample data for any slug — every composition has to build and run
with zero environment variables, and there is no database to leak from. A
*configured but incomplete* deployment is not that case: the guard still
answers 503 and the segment 404s, which is the direction a tenant boundary
should fail.

## Roles now, capabilities later

Stack ships roles. Aveiro layers a capability map and per-site `none | view |
edit` access on top, which it has earned by letting members share editing
rights on individual sites. That is the documented extension point rather than
the default: an app that needs "is this person in this org" should not have to
understand a capability matrix to get it.

When a product does grow into it, `src/lib/auth/capabilities.ts` and
`src/lib/auth/member-permissions.ts` in Aveiro are the reference.

## One provider

The org list, the selection and the loading state come from a single provider:

```ts
const { organizations, selected, slug, select, loading } = useOrg();
```

Aveiro grew both a `UserProvider` carrying organizations *and* an
`OrganizationProvider`, and the switcher then has two sources of truth. Do not
repeat it. `UserProvider` stays about the person — profile, email, global role
— and knows nothing about tenants.

**The URL selects the organization, not state held in the provider.**
`selected` is derived from the `[org]` segment, so a link, a refresh and the
back button land on the same tenant as a click on the switcher. `slug` is that
raw segment: it is there on the first paint and in demo mode, both of which
happen before — or entirely without — `/api/orgs` coming back, so links build
from `slug` and `selected` is for display.

`select(slug)` re-roots the current path rather than jumping to a fixed landing
page: switching organizations on `/app/acme/settings` lands on
`/app/beta/settings`, and whoever switched stays on the page they were reading.

The switcher itself is composition over Once UI primitives — `UserMenu` for the
trigger, `Option selected` for the list, in the product `Header` — not a
component of its own, because what varies between apps is the routing, and the
provider owns that.

## The API the slice ships

Four routes, and each one is an example of the shape an org-scoped handler
takes: resolve the slug through a guard, hand back on failure, then use
`guard.org.id` for everything that touches the database.

| Route | Gate |
| --- | --- |
| `GET /api/orgs` | signed in — lists the caller's orgs, creating the personal one |
| `POST /api/orgs` | signed in — creates an org, caller becomes owner |
| `GET /api/orgs/[org]` | `requireOrg` |
| `PATCH /api/orgs/[org]` | `requireOrgAdmin` — rename |
| `DELETE /api/orgs/[org]` | `requireOrgOwner` — never a personal one |
| `GET /api/orgs/[org]/members` | `requireOrg` — one server-side page (below) |
| `PATCH`/`DELETE /api/orgs/[org]/members` | `requireOrgAdmin`; `DELETE ?userId=me` is leaving, `requireOrg` |
| `GET`/`POST`/`DELETE /api/orgs/[org]/invitations` | `requireOrgAdmin` (with billing, `POST` also needs the `invitations` feature) |
| `GET`/`POST /api/invitations/[token]` | signed in — preview and accept |

Two rules the member routes enforce that a role check alone would not:
an organization must keep at least one owner, so the last one can be neither
demoted nor removed; and **only an owner may act on another owner** — being an
admin gets you into the members list, not authority over the people above you
in it.

**Ownership changes hands in two steps.** Only an owner can make someone an
owner; the old owner then steps down or leaves. At no point does the
organization have nobody owning it, and each step can be refused on its own.

**A personal organization is just for its user**: it cannot be left, deleted
or invited into.

**The slug is immutable**: it is in every URL the tenant has handed out, and
changing it needs a redirect story this slice does not have.

## Adopting this in an app that already exists

Frametic, Scenetic and Studio have no tenancy today. The path when one grows
it:

1. Add the slice and run `supabase/orgs.sql`.
2. Backfill: add `organization_id` to existing tables and point every row at
   its owner's personal organization. Total, because personal orgs are
   universal.
3. Replace direct queries with the guards, starting at the API routes.
4. Move org-scoped routes under `/app/[org]/`, leaving account-level pages
   where they are.

Steps 1 and 2 are safe to land on their own — the column is unused until step 3
reads it.

## Invitations

An admin invites an email address with a role (`admin` or `member`, never
`owner`). The response carries a link, `/invite/<token>`, once: the database
keeps only the token's SHA-256, so a leaked table cannot be replayed as
invitations. Stack sends no email; the admin copies the link, or the app
wires `createInvitation` to its own mailer.

Accepting needs two things: a live invitation (not used, revoked or past its
7 days) and a signed-in user whose **confirmed** email is the address it was
sent to. A forwarded link is useless to anyone else. Signed-out visitors are
sent to `/auth?next=/invite/<token>` and come straight back. Re-inviting an
address revokes its open invitation, and a link works once.

## Lists: server-mode tables

`src/lib/data` is how an org-scoped list is paged. The route parses the
request with a spec that names the columns that may sort and the values each
filter accepts, and nothing else reaches the database:

```ts
const query = parseTableQuery(new URL(request.url).searchParams, MEMBERS_QUERY_SPEC);
const result = await listOrgMembersPage(guard, query); // { rows, count, page, perPage }
```

On the client, `useServerTable(source, spec)` drives core's `DataTable` in
server mode: page, size, sort, search and filters live in the URL, each change
fetches one page, a stale response never overwrites a newer one, and
`tableProps` spreads straight onto the table. Demo mode answers the same
queries in memory with `queryInMemory`, so the table behaves the same with no
database. The Users page is the worked example.

## Shared Supabase projects

`organizations` and `organization_members` are unprefixed, so an app joining a
project other products already share must prefix them and adjust
`src/lib/orgs/` to match. Same rules as the auth slice: see "Shared Supabase
projects" in `README.md`.

## Not in scope yet

Invitation emails (the link is copied by hand), renaming a slug, and
per-resource capabilities. Org-level billing is the `billing` slice — see
`billing.md`.

The org-scoped pages the `dashboard` surface ships still render the template's
sample data; moving them under `/app/[org]` is what makes the tenant real in
the URL and in the guards, not what makes the dashboard read per-tenant rows.
