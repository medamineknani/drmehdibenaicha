import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

/**
 * The practitioner area is the only place where the requests of the patients
 * are read and changed. Its endpoints must refuse a request without a valid
 * session, refuse a request that comes from another site, and never lose a
 * change.
 *
 * The cookies of the request are mocked here: the session is the guard, and
 * the guard is what these tests check.
 */

const cookieStore = new Map<string, string>();

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) =>
      cookieStore.has(name) ? { name, value: cookieStore.get(name) } : undefined,
    set: (name: string, value: string) => {
      cookieStore.set(name, value);
    },
    delete: (name: string) => {
      cookieStore.delete(name);
    },
  }),
}));

const { POST: loginPost } = await import("@/app/api/admin/login/route");
const { POST: logoutPost } = await import("@/app/api/admin/logout/route");
const { POST: statusPost } = await import(
  "@/app/api/admin/submissions/[id]/status/route"
);
const { POST: deletePost } = await import(
  "@/app/api/admin/submissions/[id]/route"
);
const { closeDatabase } = await import("@/lib/db/client");
const {
  createSubmission,
  listSubmissions,
  countSubmissions,
} = await import("@/lib/db/submissions");

const PASSWORD = "mot-de-passe-de-test";
const SECRET = "secret-de-session-de-test";

let workspace = "";
let originalEnv: Record<string, string | undefined> = {};

beforeAll(() => {
  workspace = mkdtempSync(join(tmpdir(), "drbenaicha-admin-"));
  process.env.DATABASE_PATH = join(workspace, "clinic.sqlite");
  process.env.ADMIN_PASSWORD = PASSWORD;
  process.env.ADMIN_SESSION_SECRET = SECRET;
  originalEnv = { ...process.env };
});

afterAll(() => {
  closeDatabase();
  rmSync(workspace, { recursive: true, force: true });
});

afterEach(() => {
  cookieStore.clear();
  process.env = { ...originalEnv } as NodeJS.ProcessEnv;
});

/** A form post, as the browser sends it. */
function post(
  url: string,
  body: Record<string, string>,
  origin?: string,
  extra?: Record<string, string>,
) {
  return new Request(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      ...(origin ? { origin } : {}),
      ...(extra ?? {}),
    },
    body: new URLSearchParams(body).toString(),
  });
}

/** The location of a redirection, relative to the site. */
function locationOf(response: Response): string {
  const location = response.headers.get("location") ?? "";
  return location.replace(/^https?:\/\/[^/]+/, "");
}

describe("practitioner area — login", () => {
  it("refuses a wrong password and opens no session", async () => {
    const response = await loginPost(
      post("http://localhost/api/admin/login", { password: "wrong" }),
    );

    expect(response.status).toBe(303);
    expect(locationOf(response)).toBe("/admin/login?error=1");
    expect(cookieStore.size).toBe(0);
  });

  it("refuses a request that comes from another site", async () => {
    const response = await loginPost(
      post(
        "http://localhost/api/admin/login",
        { password: PASSWORD },
        "https://evil.example",
      ),
    );

    expect(response.status).toBe(403);
    expect(cookieStore.size).toBe(0);
  });

  it("refuses a request that the browser marks as cross-site", async () => {
    const response = await loginPost(
      post(
        "http://localhost/api/admin/login",
        { password: PASSWORD },
        undefined,
        { "sec-fetch-site": "cross-site" },
      ),
    );

    expect(response.status).toBe(403);
    expect(cookieStore.size).toBe(0);
  });

  it("accepts a request that the browser marks as same-origin", async () => {
    const response = await loginPost(
      post(
        "http://localhost/api/admin/login",
        { password: PASSWORD },
        undefined,
        { "sec-fetch-site": "same-origin" },
      ),
    );

    expect(response.status).toBe(303);
    expect(cookieStore.size).toBe(1);
  });

  it("opens a signed session with the right password", async () => {
    const response = await loginPost(
      post("http://localhost/api/admin/login", { password: PASSWORD }),
    );

    expect(response.status).toBe(303);
    expect(locationOf(response)).toBe("/admin");

    const token = cookieStore.get("drb_admin_session");
    expect(token).toBeTruthy();
    expect(token).not.toContain(PASSWORD);
  });
});

describe("practitioner area — guarded writes", () => {
  it("refuses a status change without a session", async () => {
    const created = createSubmission({
      name: "Patient",
      email: "patient@example.com",
      message: "Bonjour",
      locale: "fr",
    });

    const response = await statusPost(
      post(`http://localhost/api/admin/submissions/${created.id}/status`, {
        status: "read",
      }),
      { params: Promise.resolve({ id: String(created.id) }) },
    );

    expect(response.status).toBe(303);
    expect(locationOf(response)).toBe("/admin/login");
    expect(listSubmissions({ status: "read" })).toHaveLength(0);
  });

  it("refuses a deletion without a session", async () => {
    const created = createSubmission({
      name: "Patient",
      email: "patient@example.com",
      message: "Bonjour",
      locale: "fr",
    });
    const before = countSubmissions();

    const response = await deletePost(
      post(`http://localhost/api/admin/submissions/${created.id}`, {}),
      { params: Promise.resolve({ id: String(created.id) }) },
    );

    expect(response.status).toBe(303);
    expect(locationOf(response)).toBe("/admin/login");
    expect(countSubmissions()).toBe(before);
  });

  it("refuses a status change that comes from another site", async () => {
    await loginPost(
      post("http://localhost/api/admin/login", { password: PASSWORD }),
    );
    const created = createSubmission({
      name: "Patient",
      email: "patient@example.com",
      message: "Bonjour",
      locale: "fr",
    });

    const response = await statusPost(
      post(
        `http://localhost/api/admin/submissions/${created.id}/status`,
        { status: "read" },
        "https://evil.example",
      ),
      { params: Promise.resolve({ id: String(created.id) }) },
    );

    expect(response.status).toBe(403);
    expect(listSubmissions({ status: "read" })).toHaveLength(0);
  });

  it("refuses a status that does not exist", async () => {
    await loginPost(
      post("http://localhost/api/admin/login", { password: PASSWORD }),
    );
    const created = createSubmission({
      name: "Patient",
      email: "patient@example.com",
      message: "Bonjour",
      locale: "fr",
    });

    const response = await statusPost(
      post(`http://localhost/api/admin/submissions/${created.id}/status`, {
        status: "invented",
      }),
      { params: Promise.resolve({ id: String(created.id) }) },
    );

    expect(response.status).toBe(400);
    expect(listSubmissions({ status: "read" })).toHaveLength(0);
  });

  it("moves a request to another status with a valid session", async () => {
    await loginPost(
      post("http://localhost/api/admin/login", { password: PASSWORD }),
    );
    const created = createSubmission({
      name: "Patient",
      email: "patient@example.com",
      message: "Bonjour",
      locale: "fr",
    });

    const response = await statusPost(
      post(`http://localhost/api/admin/submissions/${created.id}/status`, {
        status: "read",
      }),
      { params: Promise.resolve({ id: String(created.id) }) },
    );

    expect(response.status).toBe(303);
    expect(locationOf(response)).toBe("/admin");

    const updated = listSubmissions({ status: "read" });
    expect(updated).toHaveLength(1);
    expect(updated[0].id).toBe(created.id);
  });

  it("deletes a request permanently with a valid session", async () => {
    await loginPost(
      post("http://localhost/api/admin/login", { password: PASSWORD }),
    );
    const created = createSubmission({
      name: "Patient",
      email: "patient@example.com",
      message: "Bonjour",
      locale: "fr",
    });
    const before = countSubmissions();

    const response = await deletePost(
      post(`http://localhost/api/admin/submissions/${created.id}`, {}),
      { params: Promise.resolve({ id: String(created.id) }) },
    );

    expect(response.status).toBe(303);
    expect(countSubmissions()).toBe(before - 1);
    expect(listSubmissions().some((row) => row.id === created.id)).toBe(false);
  });
});

describe("practitioner area — logout", () => {
  it("closes the session and refuses a cross-origin request", async () => {
    await loginPost(
      post("http://localhost/api/admin/login", { password: PASSWORD }),
    );
    expect(cookieStore.size).toBe(1);

    const refused = await logoutPost(
      post("http://localhost/api/admin/logout", {}, "https://evil.example"),
    );
    expect(refused.status).toBe(403);
    expect(cookieStore.size).toBe(1);

    const response = await logoutPost(
      post("http://localhost/api/admin/logout", {}),
    );
    expect(response.status).toBe(303);
    expect(locationOf(response)).toBe("/admin/login");
  });
});
