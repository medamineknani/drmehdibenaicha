import { createHash } from "node:crypto";
import { countRecentSubmissions } from "./db/submissions";

/**
 * Helpers around the incoming request.
 *
 * The address of the visitor is never stored in clear: only a salted hash
 * reaches the database, and it is only used to slow down the spam bots.
 */

/** Address of the client, as seen by the reverse proxy in front of the site. */
export function clientAddress(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

/** Salted hash of an address: stable enough to count requests, useless to locate a visitor. */
export function hashAddress(address: string): string {
  const salt =
    process.env.CONTACT_RATE_LIMIT_SALT ??
    process.env.ADMIN_SESSION_SECRET ??
    "drbenaicha-contact";
  return createHash("sha256").update(`${salt}:${address}`).digest("hex").slice(0, 32);
}

function numberFromEnv(name: string, fallback: number): number {
  const raw = process.env[name];
  if (!raw) return fallback;
  const value = Number(raw);
  return Number.isFinite(value) ? value : fallback;
}

/**
 * Whether the visitor already sent too many messages.
 *
 * The limit is generous enough for a real visitor and tight enough to stop a
 * bot that ignores the honeypot.
 */
export function isRateLimited(ipHash: string): boolean {
  const limit = numberFromEnv("CONTACT_RATE_LIMIT", 5);
  if (limit <= 0) return false;

  const windowMinutes = numberFromEnv("CONTACT_RATE_LIMIT_WINDOW_MINUTES", 60);
  if (windowMinutes <= 0) return false;

  return countRecentSubmissions(ipHash, windowMinutes) >= limit;
}
