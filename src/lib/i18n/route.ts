import { NextResponse, type NextRequest } from "next/server";

/**
 * The page a request renders and the response that lets it through, handed
 * from each step of src/proxy.ts to the next. `pass(page)` renders another
 * page under the same URL (a rewrite): the dashboard's step sends a dashboard
 * user's `/` to its splash that way.
 */
export type ProxyRoute = { pathname: string; pass: (page?: string) => NextResponse };

/**
 * The language step of src/proxy.ts for an app without language URLs (no
 * i18n slice): every URL renders its own page.
 */
export function pathProxy(
  request: NextRequest,
  next: (route: ProxyRoute) => NextResponse | Promise<NextResponse>,
): NextResponse | Promise<NextResponse> {
  const { pathname } = request.nextUrl;
  return next({
    pathname,
    // Lazily, so cookies a later step sets on the request (a refreshed
    // session) are in the headers the page sees.
    pass: (page = pathname) => {
      if (page === pathname) return NextResponse.next({ request });
      const url = request.nextUrl.clone();
      url.pathname = page;
      return NextResponse.rewrite(url, { request });
    },
  });
}
