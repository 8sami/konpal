import { createRequire } from "node:module";
import mdx from "@next/mdx";
import { withSentryConfig } from "@sentry/nextjs/config";

const withMDX = mdx({
  extension: /\.mdx?$/,
  options: {},
});

// Rich chat answers render through core's runtime catalog, whose Map view
// imports maplibre-gl (an optional peer) even though the chat never offers a
// map. Without the package installed, that import resolves to an empty module
// so the build does not fail; with it, the real one is used.
const require = createRequire(import.meta.url);
const hasMaplibre = (() => {
  try {
    // maplibre-gl 6 exports only an `import` entry, which require.resolve
    // cannot see; its package.json is exported, so look for that.
    require.resolve("maplibre-gl/package.json");
    return true;
  } catch {
    return false;
  }
})();

// Baseline security headers for every response. No full CSP: a strict script
// policy would break Once UI's inline theme script and the analytics and
// feedback widgets, so only `frame-ancestors` is set.
// - nosniff: a file is only ever read as the type it was served with.
// - Referrer-Policy: other sites see your origin, never a page's path or query
//   (invitation tokens, share links, search terms).
// - Framing: only your own pages may put yours in a frame, so no other site
//   can lay a page of yours under its own to steal clicks. For a page that
//   must be embedded elsewhere (a form, a widget), leave it out of the rule's
//   `source` (`/((?!embed/).*)`) and give it its own rule with only the
//   `frame-ancestors` it needs: X-Frame-Options cannot name other sites.
// - Permissions-Policy: no camera, location or USB; the microphone only on
//   your own pages (the chat's voice input).
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(self), geolocation=(), usb=(), browsing-topics=()",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  ...(hasMaplibre
    ? {}
    : { turbopack: { resolveAlias: { "maplibre-gl": "./src/lib/chat/no-maplibre.js" } } }),
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  transpilePackages: ["next-mdx-remote"],
  // Logos, screenshots and OG images in public/ have no content hash in their
  // names, so they are cached for a day and revalidated in the background
  // rather than marked immutable. Every response also gets the baseline
  // security headers above.
  async headers() {
    const cache = [
      { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
    ];
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/images/:path*", headers: cache },
      { source: "/trademarks/:path*", headers: cache },
    ];
  },
  sassOptions: {
    compiler: "modern",
    silenceDeprecations: ["legacy-js-api"],
  },
  images: {
    // OgCard shows link-preview images through /api/og/proxy?url=…, and
    // Next 16 optimizes a local src with a query string only when a pattern
    // allows it.
    localPatterns: [{ pathname: "/api/og/proxy" }, { pathname: "/**", search: "" }],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },
      // Product photographs from the shopify slice.
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
      },
      // Product photographs from the fourthwall slice.
      {
        protocol: "https",
        hostname: "**.fourthwall.com",
      },
      {
        protocol: "https",
        hostname: "**.fourthwall.dev",
      },
    ],
  },
};

// Sentry (the sentry slice): source maps go up when SENTRY_AUTH_TOKEN,
// SENTRY_ORG and SENTRY_PROJECT are set at build time, so stack traces read
// as the source. Without them the build is unchanged.
export default withSentryConfig(withMDX(nextConfig), {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  authToken: process.env.SENTRY_AUTH_TOKEN,
  sourcemaps: { disable: !process.env.SENTRY_AUTH_TOKEN },
  silent: !process.env.CI,
  telemetry: false,
});