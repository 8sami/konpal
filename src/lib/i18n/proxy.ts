import { NextResponse, type NextRequest } from "next/server";
import {
  LOCALE_COOKIE,
  LOCALE_HEADER,
  defaultLocale,
  localePath,
  locales,
  matchLocale,
} from "./index";
import { type ProxyRoute, pathProxy } from "./route";

const YEAR = 60 * 60 * 24 * 365;

/** The first language in Accept-Language the app has, by exact tag, then by language. */
function preferred(header: string | null): string | null {
  for (const part of (header ?? "").split(",")) {
    const tag = part.split(";")[0]?.trim();
    if (!tag || tag === "*") continue;
    const found = matchLocale(tag) ?? matchLocale(tag.split("-")[0]);
    if (found) return found;
  }
  return null;
}

function remember(response: NextResponse, locale: string) {
  response.cookies.set(LOCALE_COOKIE, locale, { path: "/", maxAge: YEAR, sameSite: "lax" });
  return response;
}

/**
 * The i18n slice's step of src/proxy.ts: language URLs.
 *
 * - `/hu/store` renders `/store` in Hungarian. The page is the same file; the
 *   locale reaches it as a request header, read by `getLocale()`.
 * - The default language has no prefix: `/en/store` redirects to `/store`.
 * - A visitor's language is remembered in a cookie, so the template's plain
 *   links (`href="/store"`) keep a Hungarian reader in Hungarian: an
 *   unprefixed URL redirects to their language. With no cookie yet, the
 *   browser's Accept-Language decides once.
 *
 * `next` is the step after this one, given the page to render (auth gates on
 * `/app`, not `/hu/app`). With one language this does nothing.
 */
export async function localeProxy(
  request: NextRequest,
  next: (route: ProxyRoute) => NextResponse | Promise<NextResponse>,
): Promise<NextResponse> {
  const { pathname, search } = request.nextUrl;
  if (locales.length < 2 || pathname === "/api" || pathname.startsWith("/api/")) {
    return pathProxy(request, next);
  }

  // Lazily, so cookies a later step sets on the request (a refreshed
  // session) are in the headers the page sees. `page` is another page to
  // render under the same URL (see ./route.ts).
  const passAs = (locale: string, target: string) => (page = target) => {
    const headers = new Headers(request.headers);
    headers.set(LOCALE_HEADER, locale);
    if (page === pathname) return NextResponse.next({ request: { headers } });
    const url = request.nextUrl.clone();
    url.pathname = page;
    return NextResponse.rewrite(url, { request: { headers } });
  };
  const redirect = (path: string, locale: string) => {
    const url = request.nextUrl.clone();
    url.pathname = path;
    url.search = search;
    return remember(NextResponse.redirect(url), locale);
  };

  const [, segment, ...rest] = pathname.split("/");
  const prefixed = matchLocale(segment);
  const remembered = matchLocale(request.cookies.get(LOCALE_COOKIE)?.value);
  const unprefixed = `/${rest.join("/")}`;

  if (prefixed === defaultLocale) return redirect(unprefixed, defaultLocale);

  if (!prefixed) {
    const wanted = remembered ?? preferred(request.headers.get("accept-language"));
    if (wanted && wanted !== defaultLocale) return redirect(localePath(pathname, wanted), wanted);
    // The header is set even here, so a client cannot send its own.
    const response = await next({ pathname, pass: passAs(defaultLocale, pathname) });
    return remembered ? response : remember(response, defaultLocale);
  }

  const response = await next({ pathname: unprefixed, pass: passAs(prefixed, unprefixed) });
  return remembered === prefixed ? response : remember(response, prefixed);
}
