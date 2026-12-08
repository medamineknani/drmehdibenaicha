import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  ADMIN_COOKIE,
  adminCookieOptions,
  createSessionToken,
  isValidSession,
  sessionSecret,
} from "./admin-session";
import { publicOrigin } from "./public-origin";

/**
 * Guards of the practitioner area.
 *
 * The endpoints of the area are plain form posts: they must refuse a request
 * that does not come from the site itself, and they must refuse a request
 * without a valid session.
 */

/**
 * Whether the request comes from the site.
 *
 * A form post that crosses origins would let another site use the session of
 * the practitioner, so the request has to come from the site itself.
 *
 * The browsers describe the origin of a request with three headers. They are
 * checked in that order: the modern one first, then the older ones. A request
 * that carries none of them comes from a client that is not a browser, and is
 * accepted — the session cookie itself is protected by `SameSite=Lax`.
 */
export function isSameOrigin(request: Request): boolean {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite) return fetchSite === "same-origin" || fetchSite === "none";

  const origin = request.headers.get("origin");
  if (origin) return sameHost(origin, request);

  const referer = request.headers.get("referer");
  if (referer) return sameHost(referer, request);

  return true;
}

/** Whether an absolute URL points at the host that answered the request. */
function sameHost(url: string, request: Request): boolean {
  const forwarded = request.headers.get("x-forwarded-host");
  const host = (forwarded?.split(",")[0] ?? request.headers.get("host"))?.trim();
  if (!host) return false;

  try {
    return new URL(url).host === host;
  } catch {
    return false;
  }
}

/** Whether the request carries a valid session of the practitioner. */
export async function hasSession(): Promise<boolean> {
  const secret = sessionSecret();
  if (!secret) return false;

  const store = await cookies();
  return isValidSession(store.get(ADMIN_COOKIE)?.value, secret);
}

/** Open the session of the practitioner. */
export async function startSession(): Promise<void> {
  const secret = sessionSecret();
  if (!secret) return;

  const store = await cookies();
  store.set(ADMIN_COOKIE, createSessionToken(secret), adminCookieOptions);
}

/** Close the session of the practitioner. */
export async function endSession(): Promise<void> {
  const store = await cookies();
  store.set(ADMIN_COOKIE, "", { ...adminCookieOptions, maxAge: 0 });
}

/**
 * Answer a form post with a redirection, never with a page.
 *
 * The redirection points at the address the visitor uses: the site may sit
 * behind a reverse proxy.
 */
export function redirectTo(request: Request, path: string, status = 303): NextResponse {
  return NextResponse.redirect(new URL(path, publicOrigin(request)), status);
}
