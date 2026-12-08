/**
 * Name of the cookie holding the session of the practitioner area.
 *
 * It lives in its own module so the proxy can read it without importing the
 * cryptographic helpers of the session, which the Edge runtime cannot run.
 */
export const ADMIN_COOKIE = "drb_admin_session";
