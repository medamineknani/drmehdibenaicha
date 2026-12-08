/**
 * =============================================================
 *  FRENCH TYPOGRAPHY
 * =============================================================
 *  In French, a colon, a semicolon, a question mark, an
 *  exclamation mark and the guillemets are preceded by a space
 *  that must not be a line-break opportunity. This script
 *  replaces the plain spaces of the French copy with a
 *  no-break space (U+00A0).
 *
 *  Only the French strings are touched: the files that hold a
 *  single language (…fr.ts) are processed in full, and the files
 *  that hold the three languages are processed only for the
 *  strings that follow a `fr:` key.
 * =============================================================
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const NBSP = "\u00A0";

/** Files that contain French copy only. */
const FRENCH_ONLY = [
  "src/content/procedures/esthetic.fr.ts",
  "src/content/procedures/medecine.fr.ts",
  "src/content/procedures/dermatologie.fr.ts",
  "src/content/procedures/reconstructrice.fr.ts",
  "src/content/procedures/orthognatique.fr.ts",
  "src/content/procedures/traumatologique.fr.ts",
  "src/content/faq/fr.ts",
  "src/content/legal/fr.ts",
  "src/i18n/dictionaries/fr.ts",
];

/** Files that hold the three languages side by side. */
const MIXED = ["src/content/specialties.ts", "src/config/site.ts"];

/** Apply the French spacing rules to a piece of text. */
function toFrenchTypography(text) {
  return (
    text
      // A no-break space before the two-pointed punctuation.
      .replace(/ ([:;?!])/g, `${NBSP}$1`)
      // A no-break space inside the guillemets.
      .replace(/« /g, `«${NBSP}`)
      .replace(/ »/g, `${NBSP}»`)
      // A no-break space after an opening guillemet and before a closing one.
      .replace(/([«;:!?»]) /g, "$1" + NBSP)
      // A no-break space before an opening guillemet.
      .replace(/ «/g, `${NBSP}«`)
  );
}

const stringRe = /"(?:[^"\\]|\\.)*"/g;

let changed = 0;

for (const file of FRENCH_ONLY) {
  const full = path.join(process.cwd(), file);
  const source = await readFile(full, "utf8");
  const next = source.replace(stringRe, (literal) => {
    const inner = literal.slice(1, -1);
    return `"${toFrenchTypography(inner)}"`;
  });
  if (next !== source) {
    await writeFile(full, next, "utf8");
    changed += 1;
    console.log("updated", file);
  }
}

for (const file of MIXED) {
  const full = path.join(process.cwd(), file);
  const source = await readFile(full, "utf8");
  // Only the string that follows a `fr:` key belongs to the French copy.
  const next = source.replace(
    /(fr:\s*)"((?:[^"\\]|\\.)*)"/g,
    (_match, key, inner) => `${key}"${toFrenchTypography(inner)}"`,
  );
  if (next !== source) {
    await writeFile(full, next, "utf8");
    changed += 1;
    console.log("updated", file);
  }
}

console.log(`${changed} files updated`);
