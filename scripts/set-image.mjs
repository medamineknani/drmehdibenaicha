#!/usr/bin/env node
/**
 * Sets the image of a procedure.
 *
 * The image of a procedure must match its title: the picture of a breast
 * surgery cannot illustrate a page about liposuction. This script rewrites the
 * `image` field of a procedure, in every language, so the French and the
 * Arabic pages always show the same picture.
 *
 *   node scripts/set-image.mjs <slug> </images/name.webp>
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const [slug, image] = process.argv.slice(2);

if (!slug || !image) {
  console.error("usage: node scripts/set-image.mjs <slug> </images/name.webp>");
  process.exit(1);
}

const DIRECTORY = path.join(process.cwd(), "src", "content", "procedures");

let changed = 0;

for (const file of ["esthetic.fr.ts", "esthetic.ar.ts", "medecine.fr.ts", "medecine.ar.ts", "dermatologie.fr.ts", "dermatologie.ar.ts", "reconstructrice.fr.ts", "reconstructrice.ar.ts", "orthognatique.fr.ts", "orthognatique.ar.ts", "traumatologique.fr.ts", "traumatologique.ar.ts"]) {
  const full = path.join(DIRECTORY, file);
  const source = readFileSync(full, "utf8");

  // The image of a procedure follows its slug, inside the same object.
  const pattern = new RegExp(
    `(slug: "${slug}",[\\s\\S]{0,1200}?image: ")[^"]+(")`,
  );

  if (!pattern.test(source)) continue;

  const updated = source.replace(pattern, `$1${image}$2`);
  if (updated !== source) {
    writeFileSync(full, updated, "utf8");
    changed += 1;
  }
}

console.log(
  changed > 0
    ? `[image] ${slug} → ${image} (${changed} file(s))`
    : `[image] ${slug}: nothing found`,
);
