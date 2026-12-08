import { NextResponse } from "next/server";
import { endSession, isSameOrigin, redirectTo } from "@/lib/admin-request";

/** Close the session of the practitioner. */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  }

  await endSession();

  return redirectTo(request, "/admin/login");
}
