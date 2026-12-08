/**
 * Public address of the site.
 *
 * Behind a reverse proxy — nginx, Caddy, the preview of the platform — the
 * request reaches the application with the internal address of the server.
 * A redirection built from that address sends the visitor to
 * `http://127.0.0.1:3000/…`, which is useless outside of the server.
 *
 * The headers set by the proxy are therefore honoured: the redirections
 * point at the address the visitor actually uses.
 */

/** The headers of a request, whatever its implementation. */
type HeaderReader = { headers: Headers };

/** The first value of a header that may hold a list. */
function first(value: string | null): string {
  return value?.split(",")[0]?.trim() ?? "";
}

/**
 * Whether an address belongs to the machine itself.
 *
 * A request that reaches the server directly carries such an address, and
 * the protocol is then the plain one.
 */
function isLocal(host: string): boolean {
  const name = host.replace(/:\d+$/, "").toLowerCase();

  if (name === "localhost" || name === "[::1]") return true;
  if (name.startsWith("127.")) return true;
  if (name.startsWith("10.")) return true;
  if (name.startsWith("192.168.")) return true;
  if (name.startsWith("169.254.")) return true;

  return false;
}

/**
 * The origin the visitor sees, for example `https://www.drbenaicha.com`.
 *
 * The forwarded host wins: it is the one the proxy sets. The `Host` header
 * is the fallback when the site is reached directly.
 *
 * A public address is always served in HTTPS. The proxy that sits in front
 * of the site usually talks plain HTTP to the application — Next.js then
 * completes the `x-forwarded-proto` header with `http` — but the visitor
 * arrives in HTTPS. A redirection built from `http://` would be refused by
 * the browser as mixed content, and the session cookie of the practitioner
 * would not even be stored.
 */
export function publicOrigin(request: HeaderReader): string {
  const forwardedHost = first(request.headers.get("x-forwarded-host"));
  const host = forwardedHost || first(request.headers.get("host")) || "localhost";

  if (!isLocal(host)) return `https://${host}`;

  const forwardedProto = first(request.headers.get("x-forwarded-proto"));
  const protocol = forwardedProto || "http";

  return `${protocol}://${host}`;
}
