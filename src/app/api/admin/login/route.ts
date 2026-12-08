import { NextResponse } from "next/server";
import { isValidPassword } from "@/lib/admin-session";
import {
  isSameOrigin,
  redirectTo,
  startSession,
} from "@/lib/admin-request";

/**
 * Login of the practitioner area.
 *
 * The form posts here, the password is checked and the session is opened.
 */

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  }

  const form = await request.formData();
  const password = String(form.get("password") ?? "");

  if (!isValidPassword(password)) {
    return redirectTo(request, "/admin/login?error=1");
  }

  await startSession();

  return redirectTo(request, "/admin");
}
