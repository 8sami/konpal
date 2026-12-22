# Konpal: notes for coding agents

Next.js App Router on `@once-ui-system/core`, assembled by Once UI Stack (`stack.json`). The map names every path a task needs.

<!-- once-ui-agent-harness:start -->
## How to work

Work in as few turns as you can. Read everything in one step, all read calls in one turn, by path, no folder listings: `node_modules/@once-ui-system/core/AGENTS.md`, the one bundle that fits (`node_modules/@once-ui-system/core/ai/bundles/<name>.md`), `ai/components/<Name>.md` (`.json` on core 3.2) for each component it lacks, and the project files you will change. One bundle, never two: it already holds the rules, tokens, gotchas and examples, so never open `ai/tooling/` (core 3.2: the other files at the top of `ai/`). Is a component shipped? `ai/index.md` (core 3.2: `ai/catalog.json`). Then write every file in your final reply, each whole under its path, including any you planned earlier.

Bundles: `marketing-hero` (landing hero), `pricing`, `settings`, `dashboard` (analytics), `chat`, `auth`, `roadmap`, `list-page` (list or table), `editor`, `docs-page` (docs or blog article), `app-shell` (sidebar shell), `map-app`, `page` (anything else).
<!-- once-ui-agent-harness:end -->

The scaffold runs as it is: leave providers, auth, organizations and `src/lib/` unread unless the task changes them. A new screen needs `src/app/layout.tsx`, its route group's layout and the files you change.

## Map

### Shell
- **Brand, theme, fonts:** `src/resources/once-ui.config.js`: `baseURL`, `fonts`, `style` (brand, accent, neutral, border, theme mode), `dataStyle`, `schema` (product name, logo, email), `social`.
- **Language:** `i18n.locales` there (first is the default; sets `<html lang>` and price formatting). `getLocale()` (`src/lib/i18n/server.ts`) on the server, `useLocale()` (`src/components/LocaleProvider.tsx`) on the client. UI text: `src/content/<surface>/labels.ts`, one entry per locale, read with `labelsFor()` (`src/lib/i18n`); translate there, not in components.
- **SEO:** `src/resources/seo.js`, one object per surface (title, description, path, image) for `Meta.generate` and `<Schema>`.
- **Root:** `src/app/layout.tsx`, `src/components/Providers.tsx`; MDX `src/components/Mdx.tsx`; icons `src/resources/icons.ts`. Mascot `src/components/AppMascot.tsx` (every `EmptyState`'s `visual`, the AI chat's voice): give it this app's look unless the once-ui.com composer wrote one. `npm run icons` (`scripts/app-icons.mjs`, `--mark`, `--background`) draws `src/app/apple-icon.png` and `public/app-icons/` from `public/trademarks/icon-dark.svg`; rerun it after changing the mark. `src/app/manifest.ts` takes its name from `schema`.
- **Copy:** `src/content/index.ts` re-exports the files under `src/content/`.

### Landing & marketing
- **Landing page:** `src/app/(landing)/home-content.tsx` composes the drawn sections in `src/app/(landing)/components/` (Hero, Purpose, Impact, WaysToSupport, Trail, VolunteerWall, Statement, Faq), with Header and Footer beside them. Each section is a `Ground`: a `StyleScope` in one of Konpal's colours whose `Ridge` rises over the section before it, so give a section room at its foot. Drawings are in `components/artwork/`, their CSS and the sections' type tokens in `components/landing.css` (artwork only; layout, type and controls stay core components).
- **The hero tree:** `artwork/HopeTree.tsx` draws one leaf for each of `TREE_GOAL` trees, golden ones for the `trees` stat, both in `src/content/landing/impact.ts`.
- **Copy:** `src/content/landing/labels.ts` (words) and `impact.ts` (numbers, partners, volunteers); `src/content/` holds the rest (blog, brand, legal).
- **`/` and `/home`:** `/` (`src/app/(landing)/page.tsx`) is the static landing page and its canonical URL. With the dashboard surface, the proxy rewrites a dashboard user's `/` (signed in; in demo mode, a browser that opened it) to `/start` (splash, then the dashboard) and opens `/home` to them; everyone else, crawlers too, is redirected from `/home` to `/`.
- **SEO:** `src/app/(landing)/sitemap.ts` (landing, marketing and legal pages), `src/app/robots.ts` (points at the sitemaps, keeps crawlers out of `/app` and the API).
- **Legal:** `src/content/legal/*.mdx` at `/privacy-policy` and `/terms-of-use` (rename the route folders to change the URLs).
- Routes: `/`, `/about`, `/brand`, `/contact`, `/home`, `/pricing`, `/privacy-policy`, `/products/dashboard`, `/products/landing`, `/start`, `/terms-of-use`

### Blog
- **Blog:** MDX posts in `src/content/blog/*.mdx` (frontmatter: title, summary, publishedAt, tag, image, team). `/blog` (`src/app/(blog)/blog/client.tsx`) leads with the newest post, then two featured posts, then a dated archive; tags become the topic filter. `/blog/[slug]` is statically generated and `/blog/sitemap.xml` lists every post.
- **Shell:** `src/app/(blog)/layout.tsx` uses the landing surface's header and footer when it is there, `blog/components/BlogShell.tsx` otherwise. SEO copy is the `blog` block in `src/resources/seo.js`.
- Routes: `/blog`, `/blog/[slug]`

### Dashboard & product shell
- **Signed-in shell:** `src/app/(product)/layout.tsx` in core's `SidebarProvider` (fold, width in a cookie). `components/Sidebar.tsx` is core `Sidebar` as an icon rail (folded, opens on hover), docked by the `SidebarTrigger` beside `WorkspaceMenu.tsx` (core `WorkspaceSwitcher`, `size="s"`) or ⌘B. Navs are `density="compact"` with `NavSection` headings. Places (`ProductNav`) in the middle; Help (feedback, docs, ⌘K search) and `AccountMenu.tsx` at the foot. No top bar above `s`; phones: `components/Header.tsx` (menu drawer, workspace, account). Account settings: blocks' `SettingsDialog` (`components/account/AccountSettings.tsx`, `?settings=<section>`); org settings at `/app/[org]/settings`. Org pages: `app/[org]/`; `/app` opens the first org (`/app/demo` in demo mode). `/` rewrite: `components/dashboardRoute.ts`.
- Routes: `/app`, `/app/[org]`, `/app/[org]/analytics`, `/app/[org]/settings`, `/app/[org]/users`, `/profile`

### Auth
- **Auth:** pages in `src/app/(auth)/auth/` (sign in, sign up, forgot password) and `/auth/update-password`. Everything imports sign-in from the facade `src/lib/auth/`: `config.ts` (`isAuthConfigured()`; no env vars = demo mode: nothing gated, sample data), `server.ts` (`getSessionUser()`, `requireUserAndService()`, the `ServiceClient` that org, billing and API code read and write through), `client.ts` (sign in, sign up, reset, sign out, session changes), `proxy.ts` (rate limiting and route gating, run from `src/proxy.ts`). Each re-exports the provider below; never import a provider directly.
- Routes: `/auth`, `/auth/update-password`

### Transactional email (Resend)
- **Email:** `src/lib/email/`: `send.ts` (`sendEmail()` over Resend's REST API, `isEmailConfigured()`), `invitation.ts` (the invitation email as subject, HTML and text), `index.ts` (`sendInvitationEmail()`, called by `src/app/api/orgs/[org]/invitations/route.ts`). Without `RESEND_API_KEY` and `EMAIL_FROM` nothing is sent and invitations stay copy-the-link. Supabase auth emails go through Supabase's SMTP setting, not this code.
- Details, when the task needs them: `docs/stack/email.md`

### Feedback board (Chirio)
- **Feedback:** `src/lib/feedback/chirio.ts` (`isFeedbackConfigured()`, `mintFeedbackToken()`), `src/app/api/feedback-token/route.ts` (the widget's token for the signed-in user), `src/app/(product)/components/FeedbackButtons.tsx` (Feedback and What's new: options in the sidebar's Help menu, icon buttons in the phone's top bar; a Drawer that Chirio's widget fills). The widget script loads in `src/app/(product)/layout.tsx`, and quietly in `src/app/(landing)/layout.tsx` (no button; C starts pin feedback for a signed-in person when the board's `pinFeedback` switch is on). No buttons without `CHIRIO_API_KEY` and `CHIRIO_FEEDBACK_BOARD`.
- Details, when the task needs them: `docs/stack/feedback.md`

### Languages
- **Language URLs:** `/hu/store` renders `/store` in Hungarian; the default language (first in `i18n.locales`) has no prefix. Routing in `src/lib/i18n/proxy.ts` (cookie `locale`, Accept-Language on the first visit), wired in `src/proxy.ts`. Plain links (`href="/store"`) need no prefix: the proxy redirects them to the visitor's language. `localeMeta()` from `src/lib/i18n` gives a page its own canonical and hreflang alternates. Switcher: `src/components/LocaleSwitcher.tsx` (in the store header; add it to other headers the same way).

### Newsletter (Aveiro)
- **Newsletter:** forms post to Aveiro via `src/lib/newsletter.ts` (`NEXT_PUBLIC_AVEIRO_SITE_ID`). Accounts: sign-up box and Account settings, Emails, through `src/app/api/account/newsletter` (`AVEIRO_AUDIENCE_TOKEN`, `profiles.newsletter`); subscribe only confirmed addresses.

### Organizations & multi-tenancy
- **Organizations:** every org-scoped query goes through the guards in `src/lib/orgs/server.ts` (the database does not scope rows to a tenant: application code is the boundary). Roles and `DEMO_ORG_SLUG`: `src/lib/orgs/types.ts`; invitations: `src/lib/orgs/invitations.ts`, `src/app/(orgs)/invite/[token]`; API: `src/app/api/orgs/`, `src/app/api/invitations/`. Schema: `supabase/orgs.sql` or `neon/orgs.sql`, run after the provider's first file.
- Routes: `/invite/[token]`
- Details, when the task needs them: `docs/stack/multi-tenancy.md`

### Error monitoring (Sentry)
- **Errors:** Sentry. Options for every runtime in `src/lib/sentry/options.ts`; browser init `src/instrumentation-client.ts`, server and edge `src/instrumentation.ts` (`onRequestError`). Uncaught errors report themselves; `reportError(error, context)` (`src/lib/sentry/report.ts`) reports one the code handles but someone should see. Never put emails, tokens or request bodies in the context. Off without `NEXT_PUBLIC_SENTRY_DSN`. Agents can read issues through Sentry's MCP.
- Details, when the task needs them: `docs/stack/sentry.md`

### Supabase
- **Sign-in on Supabase:** clients in `src/lib/sb/` (`session.ts` and `browser.ts` are what `src/lib/auth` re-exports; `middleware.ts` refreshes the session in the proxy). Schema: run `supabase/init.sql`, then the `supabase/*.sql` of the other slices, in the Supabase SQL editor.

## Rebranding

43 files still carry the template's identity (name, URLs, trademarks, demo copy), most first: `src/resources/seo.js` (18), `src/app/(landing)/brand/client.tsx` (12), `src/app/(landing)/products/components/Bento.tsx` (6), `src/content/about/about.js` (5), `src/app/(landing)/products/dashboard/page.tsx` (4), `src/app/(landing)/products/landing/page.tsx` (4), and 37 more. Find them all with `stack\.once-ui\.com|magic-convert|once-ui-system\/stack|Once UI|Lorant|\/trademarks\/|once-ui\.com\/pricing`. Replace or delete what the app does not need; keep the auth, org and billing code unless the task says otherwise. Logos and demo images: `public/`.

A new brand starts in Once UI's Brand Kit (in the Pro and Indie plans), which `.mcp.json` connects (`https://once-ui.com/api/mcp`, one sign-in): `generate_brand` offers four; once the person picks, `save_brand`, then `get_brand` with `files: true`, and write its files and config into `src/resources/once-ui.config.js`. Alternative styles to choose from are config only (`style`, `fonts`, `dataStyle`), never component edits.

## Checking your work

`npm run typecheck`, then `npm run build` (needs no environment variables: the app runs in demo mode), then `npm start` and request the pages.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
