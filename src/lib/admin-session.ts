import { createHmac, timingSafeEqual } from "node:crypto";
import { ADMIN_COOKIE } from "./admin-cookie";

/**
 * Session of the practitioner area.
 *
 * The session is a signed cookie: it carries no personal data and survives
 * a restart of the application. The password is never stored in clear and
 * never leaves the server.
 */

export { ADMIN_COOKIE };

/** Lifetime of a session, in seconds. */
const SESSION_TTL = 60 * 60 * 8;

/**
 * Password of the practitioner area.
 *
 * The area stays closed when the variable is missing, so a deployment can
 * never expose the contact requests by accident.
 */
export function adminPassword(): string | null {
  const value = process.env.ADMIN_PASSWORD?.trim();
  return value ? value : null;
}

/** Secret used to sign the session cookie. */
export function sessionSecret(): string | null {
  const value =
    process.env.ADMIN_SESSION_SECRET?.trim() || process.env.ADMIN_PASSWORD?.trim();
  return value ? value : null;
}

function sign(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("hex");
}

/** Compare two secrets without leaking their length through the timing. */
function safeEqual(a: string, b: string): boolean {
  const left = createHmac("sha256", "compare").update(a).digest();
  const right = createHmac("sha256", "compare").update(b).digest();
  return timingSafeEqual(left, right);
}

/** Whether the password matches the configured one. */
export function isValidPassword(candidate: string): boolean {
  const expected = adminPassword();
  if (!expected) return false;
  return safeEqual(candidate, expected);
}

/** Build the signed value of the session cookie. */
export function createSessionToken(secret: string): string {
  const expiresAt = Date.now() + SESSION_TTL * 1000;
  const payload = String(expiresAt);
  return `${payload}.${sign(payload, secret)}`;
}

/** Whether a session cookie is valid and not expired. */
export function isValidSession(
  token: string | undefined,
  secret: string,
): boolean {
  if (!token) return false;

  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;

  if (!safeEqual(signature, sign(payload, secret))) return false;

  const expiresAt = Number(payload);
  return Number.isFinite(expiresAt) && expiresAt > Date.now();
}

/** Options of the session cookie. */
export const adminCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_TTL,
};
