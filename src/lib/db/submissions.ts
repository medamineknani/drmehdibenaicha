import { getDatabase } from "./client";

/**
 * Contact requests received through the contact form.
 *
 * They are the primary record of the site: the e-mail notification is a
 * convenience, the database is the source of truth.
 */

export const SUBMISSION_STATUSES = ["new", "read", "archived"] as const;
export type SubmissionStatus = (typeof SUBMISSION_STATUSES)[number];

export type ContactSubmission = {
  id: number;
  createdAt: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  locale: string;
  status: SubmissionStatus;
  /** Whether the notification e-mail reached the provider. */
  notified: boolean;
};

export type NewSubmission = {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  locale: string;
  /** Hashed client address, used for the spam rate limit only. */
  ipHash?: string;
};

type Row = {
  id: number;
  created_at: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  locale: string;
  status: string;
  notified: number;
};

function toSubmission(row: Row): ContactSubmission {
  return {
    id: row.id,
    createdAt: row.created_at,
    name: row.name,
    email: row.email,
    phone: row.phone,
    subject: row.subject,
    message: row.message,
    locale: row.locale,
    status: (SUBMISSION_STATUSES as readonly string[]).includes(row.status)
      ? (row.status as SubmissionStatus)
      : "new",
    notified: row.notified === 1,
  };
}

/** Store a contact request and return it with its identifier. */
export function createSubmission(input: NewSubmission): ContactSubmission {
  const db = getDatabase();

  const info = db
    .prepare(
      `INSERT INTO contact_submissions (name, email, phone, subject, message, locale, ip_hash)
       VALUES (@name, @email, @phone, @subject, @message, @locale, @ipHash)`,
    )
    .run({
      name: input.name,
      email: input.email,
      phone: input.phone || null,
      subject: input.subject || null,
      message: input.message,
      locale: input.locale,
      ipHash: input.ipHash || null,
    });

  const id = Number(info.lastInsertRowid);
  const row = db
    .prepare("SELECT * FROM contact_submissions WHERE id = ?")
    .get(id) as Row;

  return toSubmission(row);
}

/** Record whether the notification e-mail could be sent. */
export function setSubmissionNotified(id: number, notified: boolean): void {
  getDatabase()
    .prepare("UPDATE contact_submissions SET notified = ? WHERE id = ?")
    .run(notified ? 1 : 0, id);
}

/** Move a request to another status. */
export function setSubmissionStatus(
  id: number,
  status: SubmissionStatus,
): boolean {
  if (!(SUBMISSION_STATUSES as readonly string[]).includes(status)) return false;

  const info = getDatabase()
    .prepare("UPDATE contact_submissions SET status = ? WHERE id = ?")
    .run(status, id);

  return info.changes > 0;
}

/** Delete a request permanently. */
export function deleteSubmission(id: number): boolean {
  const info = getDatabase()
    .prepare("DELETE FROM contact_submissions WHERE id = ?")
    .run(id);

  return info.changes > 0;
}

/** List the requests, newest first. */
export function listSubmissions(options?: {
  status?: SubmissionStatus;
  limit?: number;
  offset?: number;
}): ContactSubmission[] {
  const { status, limit = 50, offset = 0 } = options ?? {};

  const rows = status
    ? (getDatabase()
        .prepare(
          "SELECT * FROM contact_submissions WHERE status = ? ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?",
        )
        .all(status, limit, offset) as Row[])
    : (getDatabase()
        .prepare(
          "SELECT * FROM contact_submissions ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?",
        )
        .all(limit, offset) as Row[]);

  return rows.map(toSubmission);
}

/** Number of requests, optionally for a single status. */
export function countSubmissions(status?: SubmissionStatus): number {
  const row = status
    ? (getDatabase()
        .prepare(
          "SELECT COUNT(*) AS total FROM contact_submissions WHERE status = ?",
        )
        .get(status) as { total: number })
    : (getDatabase()
        .prepare("SELECT COUNT(*) AS total FROM contact_submissions")
        .get() as { total: number });

  return row.total;
}

/**
 * Number of requests received from an address since a given delay.
 *
 * The address is never stored in clear: only a salted hash reaches the
 * database, and it is used to slow down the spam bots.
 */
export function countRecentSubmissions(
  ipHash: string,
  withinMinutes: number,
): number {
  const row = getDatabase()
    .prepare(
      `SELECT COUNT(*) AS total FROM contact_submissions
       WHERE ip_hash = ? AND created_at >= strftime('%Y-%m-%dT%H:%M:%fZ', 'now', ?)`,
    )
    .get(ipHash, `-${withinMinutes} minutes`) as { total: number };

  return row.total;
}
