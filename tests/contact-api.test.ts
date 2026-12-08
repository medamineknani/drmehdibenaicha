import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { POST } from "@/app/api/contact/route";
import { closeDatabase } from "@/lib/db/client";
import { listSubmissions } from "@/lib/db/submissions";

/**
 * The contact endpoint is the only write path of the site. It must reject
 * malformed payloads, refuse oversized input, slow down the bots and never
 * leak an internal error to the visitor.
 *
 * Every accepted request is stored in the database of the practice: the
 * records are checked here too, because a lost request is a lost patient.
 */

let workspace = "";
let originalEnv: Record<string, string | undefined> = {};

beforeAll(() => {
  workspace = mkdtempSync(join(tmpdir(), "drbenaicha-contact-"));
  process.env.DATABASE_PATH = join(workspace, "clinic.sqlite");
  // Captured once the database path is set, so restoring the environment
  // never sends the tests back to the database of the project.
  originalEnv = { ...process.env };
});

afterAll(() => {
  closeDatabase();
  rmSync(workspace, { recursive: true, force: true });
});

let addressCounter = 0;

/**
 * Every request comes from its own address: the spam guard counts the
 * requests per address, and the tests must not exhaust the quota of each
 * other.
 */
function makeRequest(body: unknown): Request {
  addressCounter += 1;
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": `203.0.113.${addressCounter}`,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const VALID = {
  name: "Amel Trabelsi",
  email: "amel@example.com",
  phone: "+216 94 000 111",
  subject: "Demande de rendez-vous",
  message: "Bonjour, je souhaite un rendez-vous pour une consultation.",
  consent: true,
  locale: "fr",
};

afterEach(() => {
  process.env = { ...originalEnv } as NodeJS.ProcessEnv;
  vi.unstubAllGlobals();
});


describe("contact API — validation", () => {
  it("rejects a malformed JSON body", async () => {
    const response = await POST(makeRequest("{not json"));
    expect(response.status).toBe(400);
  });

  it("rejects a missing name", async () => {
    const response = await POST(makeRequest({ ...VALID, name: "" }));
    expect(response.status).toBe(422);
    const body = await response.json();
    expect(body.errors.name).toBeDefined();
  });

  it("rejects an invalid e-mail address", async () => {
    const response = await POST(makeRequest({ ...VALID, email: "not-an-email" }));
    expect(response.status).toBe(422);
    const body = await response.json();
    expect(body.errors.email).toBe("invalid");
  });

  it("rejects an invalid phone number", async () => {
    const response = await POST(
      makeRequest({ ...VALID, phone: "call me maybe" }),
    );
    expect(response.status).toBe(422);
    const body = await response.json();
    expect(body.errors.phone).toBe("invalid");
  });

  it("accepts an empty phone number", async () => {
    const response = await POST(makeRequest({ ...VALID, phone: "" }));
    expect(response.status).toBe(201);
  });

  it("rejects a too short message", async () => {
    const response = await POST(makeRequest({ ...VALID, message: "salut" }));
    expect(response.status).toBe(422);
    const body = await response.json();
    expect(body.errors.message).toBe("too_short");
  });

  it("rejects an oversized message", async () => {
    const response = await POST(
      makeRequest({ ...VALID, message: "a".repeat(5000) }),
    );
    expect(response.status).toBe(422);
    const body = await response.json();
    expect(body.errors.message).toBe("too_long");
  });

  it("requires the consent", async () => {
    const response = await POST(makeRequest({ ...VALID, consent: false }));
    expect(response.status).toBe(422);
    const body = await response.json();
    expect(body.errors.consent).toBe("required");
  });
});

describe("contact API — spam protection", () => {
  it("silently accepts a filled honeypot", async () => {
    const response = await POST(makeRequest({ ...VALID, website: "http://spam" }));
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.ok).toBe(true);
  });

  it("does not store a request that filled the honeypot", async () => {
    const before = listSubmissions().length;
    await POST(makeRequest({ ...VALID, website: "http://spam" }));
    expect(listSubmissions()).toHaveLength(before);
  });

  it("slows down an address that sends too many requests", async () => {
    process.env.CONTACT_RATE_LIMIT = "2";
    process.env.CONTACT_RATE_LIMIT_WINDOW_MINUTES = "60";

    const headers = { "x-forwarded-for": "203.0.113.9" };
    const request = () =>
      new Request("http://localhost/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...headers },
        body: JSON.stringify(VALID),
      });

    expect((await POST(request())).status).toBe(201);
    expect((await POST(request())).status).toBe(201);

    const limited = await POST(request());
    expect(limited.status).toBe(429);
    const body = await limited.json();
    expect(body.error).toBe("rate_limited");
    expect(body.fallback.email).toContain("@");
  });
});

describe("contact API — storage", () => {
  it("stores the request in the database", async () => {
    const before = listSubmissions().length;

    const response = await POST(makeRequest(VALID));
    expect(response.status).toBe(201);

    const body = await response.json();
    expect(body.ok).toBe(true);
    expect(typeof body.id).toBe("number");

    const stored = listSubmissions();
    expect(stored).toHaveLength(before + 1);

    const submission = stored[0];
    expect(submission.name).toBe(VALID.name);
    expect(submission.email).toBe(VALID.email);
    expect(submission.phone).toBe(VALID.phone);
    expect(submission.subject).toBe(VALID.subject);
    expect(submission.message).toBe(VALID.message);
    expect(submission.locale).toBe("fr");
    expect(submission.status).toBe("new");
    expect(submission.notified).toBe(false);
  });

  it("never stores the address of the visitor in clear", async () => {
    await POST(
      new Request("http://localhost/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-forwarded-for": "198.51.100.7",
        },
        body: JSON.stringify(VALID),
      }),
    );

    const raw = JSON.stringify(listSubmissions());
    expect(raw).not.toContain("198.51.100.7");
  });
});

describe("contact API — notification", () => {
  it("keeps the request when no mail provider is configured", async () => {
    delete process.env.CONTACT_EMAIL_FROM;

    const response = await POST(makeRequest(VALID));
    expect(response.status).toBe(201);

    const body = await response.json();
    expect(body.ok).toBe(true);
    expect(listSubmissions()[0].notified).toBe(false);
  });

  it("sends the message when a provider is configured", async () => {
    process.env.CONTACT_EMAIL_FROM = "site@example.com";
    process.env.RESEND_API_KEY = "test-key";

    const fetchMock = vi.fn(async () => new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(makeRequest(VALID));
    expect(response.status).toBe(201);
    const body = await response.json();
    expect(body.ok).toBe(true);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [, options] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    const payload = JSON.parse(String(options.body));
    expect(payload.to).toEqual(["contact@drbenaicha.com"]);
    expect(payload.reply_to).toBe(VALID.email);
    expect(payload.html).toContain("Amel Trabelsi");

    expect(listSubmissions()[0].notified).toBe(true);
  });

  it("keeps the request when the provider fails, without leaking its error", async () => {
    process.env.CONTACT_EMAIL_FROM = "site@example.com";
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("boom", { status: 500 })),
    );

    const response = await POST(makeRequest(VALID));
    expect(response.status).toBe(201);

    const body = await response.json();
    expect(body.ok).toBe(true);
    expect(JSON.stringify(body)).not.toContain("boom");

    const stored = listSubmissions()[0];
    expect(stored.notified).toBe(false);
    expect(stored.message).toBe(VALID.message);
  });

  it("escapes HTML in the message body", async () => {
    process.env.CONTACT_EMAIL_FROM = "site@example.com";
    const fetchMock = vi.fn(async () => new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    await POST(
      makeRequest({ ...VALID, message: "<script>alert(1)</script> bonjour" }),
    );

    const [, options] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    const payload = JSON.parse(String(options.body));
    expect(payload.html).not.toContain("<script>");
    expect(payload.html).toContain("&lt;script&gt;");
  });
});
