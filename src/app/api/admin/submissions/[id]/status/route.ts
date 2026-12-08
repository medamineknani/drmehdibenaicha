import { NextResponse } from "next/server";
import { setSubmissionStatus, SUBMISSION_STATUSES } from "@/lib/db/submissions";
import { hasSession, isSameOrigin, redirectTo } from "@/lib/admin-request";

/**
 * Move a request to another status.
 *
 * The route is protected by the session of the practitioner: an unauthenticated
 * request is sent back to the login page.
 */

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  }

  if (!(await hasSession())) {
    return redirectTo(request, "/admin/login");
  }

  const { id } = await context.params;
  const form = await request.formData();
  const status = String(form.get("status") ?? "");

  if (
    !SUBMISSION_STATUSES.includes(status as (typeof SUBMISSION_STATUSES)[number])
  ) {
    return NextResponse.json({ ok: false, error: "invalid-status" }, { status: 400 });
  }

  setSubmissionStatus(Number(id), status as (typeof SUBMISSION_STATUSES)[number]);

  return redirectTo(request, "/admin");
}
