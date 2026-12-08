import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

/**
 * Database of the practice.
 *
 * The site owns its data: the contact requests are written to a SQLite file
 * that lives next to the application — or wherever `DATABASE_PATH` points —
 * so a deployment keeps every message without depending on a third-party
 * service. The file is the only thing to back up.
 */

/** Version of the schema stored in the SQLite header. */
const SCHEMA_VERSION = 1;

const MIGRATIONS: Record<number, string> = {
  1: `
    CREATE TABLE IF NOT EXISTS contact_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      subject TEXT,
      message TEXT NOT NULL,
      locale TEXT NOT NULL DEFAULT 'fr',
      status TEXT NOT NULL DEFAULT 'new',
      notified INTEGER NOT NULL DEFAULT 0,
      ip_hash TEXT
    );

    CREATE INDEX IF NOT EXISTS contact_submissions_created_at_idx
      ON contact_submissions (created_at DESC);

    CREATE INDEX IF NOT EXISTS contact_submissions_status_idx
      ON contact_submissions (status);

    CREATE INDEX IF NOT EXISTS contact_submissions_ip_hash_idx
      ON contact_submissions (ip_hash, created_at);
  `,
};

export type DatabaseHandle = Database.Database;

let handle: DatabaseHandle | null = null;
let handlePath: string | null = null;

/** Absolute path of the SQLite file the application writes to. */
export function databasePath(): string {
  const configured = process.env.DATABASE_PATH?.trim();
  if (configured) return resolve(configured);
  return resolve(process.cwd(), "data", "clinic.sqlite");
}

function migrate(db: DatabaseHandle): void {
  const current = db.pragma("user_version", { simple: true }) as number;

  for (let version = current + 1; version <= SCHEMA_VERSION; version += 1) {
    const statement = MIGRATIONS[version];
    if (!statement) break;
    db.exec(statement);
    db.pragma(`user_version = ${version}`);
  }
}

/**
 * Open the database, creating the folder and the schema on the first call.
 *
 * The connection is kept open between requests: SQLite reads and writes are
 * fast enough for the traffic of a practice, and a single connection avoids
 * the locking issues of several writers.
 */
export function getDatabase(): DatabaseHandle {
  const path = databasePath();

  if (handle && handlePath === path) return handle;

  if (handle) {
    handle.close();
    handle = null;
    handlePath = null;
  }

  mkdirSync(dirname(path), { recursive: true });

  const db = new Database(path);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  db.pragma("busy_timeout = 5000");

  migrate(db);

  handle = db;
  handlePath = path;

  return db;
}

/** Close the connection — used by the tests and by a graceful shutdown. */
export function closeDatabase(): void {
  if (!handle) return;
  handle.close();
  handle = null;
  handlePath = null;
}
