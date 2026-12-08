import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import Database from "better-sqlite3";
import { closeDatabase, databasePath, getDatabase } from "@/lib/db/client";
import {
  countSubmissions,
  createSubmission,
  deleteSubmission,
  listSubmissions,
  setSubmissionNotified,
  setSubmissionStatus,
} from "@/lib/db/submissions";

/**
 * The database is the memory of the practice: the contact requests have to
 * survive a restart, and the practitioner has to be able to read and sort
 * them. These tests run against a real SQLite file in a temporary folder.
 */

let workspace = "";

const SAMPLE = {
  name: "Amel Trabelsi",
  email: "amel@example.com",
  phone: "+216 94 000 111",
  subject: "Demande de rendez-vous",
  message: "Bonjour, je souhaite un rendez-vous pour une consultation.",
  locale: "fr",
};

beforeAll(() => {
  workspace = mkdtempSync(join(tmpdir(), "drbenaicha-db-"));
  process.env.DATABASE_PATH = join(workspace, "clinic.sqlite");
});

afterAll(() => {
  closeDatabase();
  rmSync(workspace, { recursive: true, force: true });
});

beforeEach(() => {
  const db = getDatabase();
  db.exec("DELETE FROM contact_submissions");
});

describe("database — connection", () => {
  it("uses the path given by DATABASE_PATH", () => {
    expect(databasePath()).toBe(join(workspace, "clinic.sqlite"));
  });

  it("creates the schema and keeps it between two connections", () => {
    createSubmission(SAMPLE);
    closeDatabase();

    expect(listSubmissions()).toHaveLength(1);
  });

  it("migrates an existing file without losing the requests", () => {
    createSubmission(SAMPLE);
    closeDatabase();

    // Reopening runs the migration again: it has to stay idempotent.
    getDatabase();
    expect(listSubmissions()).toHaveLength(1);
  });
});

describe("database — submissions", () => {
  it("stores a request with its identifier", () => {
    const submission = createSubmission(SAMPLE);

    expect(submission.id).toBeGreaterThan(0);
    expect(submission.name).toBe(SAMPLE.name);
    expect(submission.email).toBe(SAMPLE.email);
    expect(submission.phone).toBe(SAMPLE.phone);
    expect(submission.subject).toBe(SAMPLE.subject);
    expect(submission.message).toBe(SAMPLE.message);
    expect(submission.locale).toBe("fr");
    expect(submission.status).toBe("new");
    expect(submission.notified).toBe(false);
    expect(Date.parse(submission.createdAt)).not.toBeNaN();
  });

  it("accepts a request without phone number nor subject", () => {
    const submission = createSubmission({
      ...SAMPLE,
      phone: "",
      subject: "",
    });

    expect(submission.phone).toBeNull();
    expect(submission.subject).toBeNull();
  });

  it("lists the newest request first", () => {
    const first = createSubmission({ ...SAMPLE, name: "Première" });
    const second = createSubmission({ ...SAMPLE, name: "Seconde" });

    const all = listSubmissions();
    expect(all.map((entry) => entry.id)).toContain(first.id);
    expect(all.map((entry) => entry.id)).toContain(second.id);
    expect(all[0].id).toBeGreaterThanOrEqual(all[1].id);
  });

  it("filters the requests by status", () => {
    const submission = createSubmission(SAMPLE);
    setSubmissionStatus(submission.id, "read");

    expect(listSubmissions({ status: "read" })).toHaveLength(1);
    expect(listSubmissions({ status: "new" })).toHaveLength(0);
    expect(countSubmissions("read")).toBe(1);
    expect(countSubmissions()).toBe(1);
  });

  it("ignores an unknown status", () => {
    const submission = createSubmission(SAMPLE);
    expect(
      setSubmissionStatus(submission.id, "invented" as never),
    ).toBe(false);
    expect(listSubmissions()[0].status).toBe("new");
  });

  it("records whether the notification was sent", () => {
    const submission = createSubmission(SAMPLE);
    setSubmissionNotified(submission.id, true);
    expect(listSubmissions()[0].notified).toBe(true);

    setSubmissionNotified(submission.id, false);
    expect(listSubmissions()[0].notified).toBe(false);
  });

  it("deletes a request", () => {
    const submission = createSubmission(SAMPLE);

    expect(deleteSubmission(submission.id)).toBe(true);
    expect(listSubmissions()).toHaveLength(0);
    expect(deleteSubmission(submission.id)).toBe(false);
  });
});

describe("database — backup", () => {
  it("produces a single consistent file that holds every request", async () => {
    const { execFile } = await import("node:child_process");
    const { promisify } = await import("node:util");
    const { existsSync } = await import("node:fs");
    const run = promisify(execFile);

    createSubmission(SAMPLE);
    createSubmission({ ...SAMPLE, email: "second@example.com" });

    const destination = join(workspace, "backup.sqlite");
    await run(process.execPath, ["scripts/backup.mjs", destination], {
      cwd: process.cwd(),
      env: { ...process.env, DATABASE_PATH: databasePath() },
    });

    expect(existsSync(destination)).toBe(true);

    const backup = new Database(destination, { readonly: true });
    try {
      const rows = backup
        .prepare("SELECT name, email FROM contact_submissions ORDER BY id")
        .all() as { name: string; email: string }[];
      expect(rows).toHaveLength(2);
      expect(rows[0].email).toBe(SAMPLE.email);
    } finally {
      backup.close();
    }
  });

  it("never overwrites an existing backup", async () => {
    const { execFile } = await import("node:child_process");
    const { promisify } = await import("node:util");
    const { readdirSync, readFileSync } = await import("node:fs");
    const run = promisify(execFile);

    createSubmission(SAMPLE);

    const destination = join(workspace, "twice.sqlite");
    await run(process.execPath, ["scripts/backup.mjs", destination], {
      cwd: process.cwd(),
      env: { ...process.env, DATABASE_PATH: databasePath() },
    });
    const first = readFileSync(destination, "utf8");

    await run(process.execPath, ["scripts/backup.mjs", destination], {
      cwd: process.cwd(),
      env: { ...process.env, DATABASE_PATH: databasePath() },
    });

    expect(readFileSync(destination, "utf8")).toBe(first);
    expect(readdirSync(workspace).filter((name) => name.endsWith(".sqlite")).length)
      .toBeGreaterThan(1);
  });
});
