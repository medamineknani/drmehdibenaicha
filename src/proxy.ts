import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/i18n";
import { ADMIN_COOKIE } from "@/lib/admin-cookie";
import { isKnownProcedureSlug, isKnownSpecialtySlug } from "@/lib/routes";
import { publicOrigin } from "@/lib/public-origin";

/** Header carrying the locale of the request towards the global 404 page. */
const LOCALE_HEADER = "x-clinic-locale";

/**
 * Internal prefix used to reach the global 404 page.
 *
 * It matches no route of the site, so a request rewritten under it is
 * answered by `app/global-not-found.tsx` with a real 404 status.
 */
const MISSING_PREFIX = "/__missing__";

/**
 * Whether the URL points at a dynamic route with an unknown slug.
 *
 * Those URLs match a route whose page calls `notFound()`. Next.js answers
 * them with an empty document because of an upstream regression
 * (vercel/next.js#99287), so the proxy rewrites them to a path that
 * matches no route and lets the global 404 page render them properly.
 */
function hasUnknownSlug(segments: string[]): boolean {
  if (segments.length !== 3) return false;

  const [, section, slug] = segments;
  if (section === "procedures") return !isKnownProcedureSlug(slug);
  if (section === "specialties") return !isKnownSpecialtySlug(slug);
  return false;
}

/**
 * Every URL of the site lives under a locale prefix.
 *
 * A request without one is redirected to the default locale, which keeps a
 * single canonical URL per page and avoids duplicated content. The locale of
 * the request is forwarded to the global 404 page, which serves the URLs that
 * match no route.
 */export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // The address the visitor uses: the proxy may sit in front of the site.
  const origin = publicOrigin(request);

  // Static assets and the API are served as-is.
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".") ||
    pathname === "/sitemap.xml" ||
    pathname === "/robots.txt"
  ) {
    return NextResponse.next();
  }

  // The practitioner area has its own root layout and its own URLs. A
  // request without a session is sent to the login page before anything is
  // rendered.
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    if (pathname !== "/admin/login" && !request.cookies.has(ADMIN_COOKIE)) {
      return NextResponse.redirect(new URL("/admin/login", origin));
    }
    return NextResponse.next();
  }

  const segments = pathname.split("/").filter(Boolean);
  const locale = segments[0] ?? "";

  if (!isLocale(locale)) {
    const suffix = pathname === "/" ? "" : pathname;
    return NextResponse.redirect(new URL(`/${defaultLocale}${suffix}`, origin));
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(LOCALE_HEADER, locale);

  if (hasUnknownSlug(segments)) {
    return NextResponse.rewrite(
      new URL(`${MISSING_PREFIX}${pathname}`, request.url),
      { request: { headers: requestHeaders } },
    );
  }

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
