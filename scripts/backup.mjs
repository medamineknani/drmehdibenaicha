#!/usr/bin/env node
/**
 * Backup of the database of the practice.
 *
 * The site runs SQLite in WAL mode: the live file is accompanied by two
 * extra files. Copying the three of them while the site writes is not safe,
 * so the backup is made by SQLite itself, which produces a single consistent
 * file that can be restored on its own.
 *
 *   node scripts/backup.mjs [destination]
 *
 * The destination defaults to `<DATABASE_PATH>.backup` next to the database.
 * The backup never overwrites an existing file: a new name is chosen
 * instead, so a backup is never lost.
 */

import Database from "better-sqlite3";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const configured = process.env.DATABASE_PATH?.trim();
const source = resolve(
  configured && configured !== ":memory:" ? configured : "data/clinic.sqlite",
);

if (!existsSync(source)) {
  console.error(`[backup] the database does not exist: ${source}`);
  process.exit(1);
}

/** A destination that does not exist yet. */
function freePath(wanted) {
  if (!existsSync(wanted)) return wanted;

  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const candidate = join(dirname(wanted), `${stamp}.sqlite`);
  return existsSync(candidate) ? `${candidate}.1` : candidate;
}

const destination = freePath(
  resolve(process.argv[2] ?? `${source}.backup`),
);

mkdirSync(dirname(destination), { recursive: true });

const db = new Database(source, { readonly: true });
try {
  db.exec(`VACUUM INTO '${destination.replace(/'/g, "''")}'`);
} finally {
  db.close();
}

const size = statSync(destination).size;
console.log(`[backup] ${source} -> ${destination} (${size} octets)`);
