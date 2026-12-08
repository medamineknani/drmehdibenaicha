import { NextResponse } from "next/server";
import { deleteSubmission } from "@/lib/db/submissions";
import { hasSession, isSameOrigin, redirectTo } from "@/lib/admin-request";

/**
 * Delete a request permanently.
 *
 * The deletion is confirmed by the practitioner on the dashboard before the
 * form is sent, and the route is protected by the session.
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
  deleteSubmission(Number(id));

  return redirectTo(request, "/admin");
}
