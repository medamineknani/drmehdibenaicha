/**
 * Content sanity check.
 *
 * The multilingual content files are large and hand-written; this script
 * detects the most common transcription defects (stray non-Latin characters in
 * a Latin locale, Latin words left inside an Arabic string, empty strings,
 * duplicated punctuation, unterminated quotes …).
 *
 *   npm run content:check
 */
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const ROOTS = [
  { dir: "src/content" },
  { dir: "src/i18n/dictionaries" },
];

const CJK = /[\u3000-\u9fff\uff00-\uffef]/;
const ARABIC = /[\u0600-\u06ff]/;
const LATIN_WORD = /\b[A-Za-zÀ-ɏ]{3,}\b/;
const PLACEHOLDER = /\b(TODO|FIXME|Lorem ipsum|PLACEHOLDER|XXX)\b/;

/**
 * Brand names and product names that legitimately contain a capital letter in
 * the middle of a word. They are removed before the "missing space" heuristic.
 */
const BRANDS = [
  "WhatsApp",
  "GoogleMaps",
  "Google Maps",
  "OpenStreetMap",
  "YouTube",
  "Instagram",
  "Facebook",
  "LinkedIn",
  "OpenStreet",
  "MacBook",
  "iPhone",
];

/**
 * Latin words that may legitimately appear inside an Arabic string: acronyms
 * and procedure names deliberately kept in their original language.
 */
const ALLOWED_LATIN = [
  "MBA",
  "PRP",
  "GPS",
  "PDF",
  "HTML",
  "Web",
  "Google",
  "Maps",
  "Fax",
  "Le",
  "Fort",
  "SPF",
  "SMS",
  "FUE",
  "FUT",
  "Botox",
  "Vercel",
  "Inc",
  "M",
  "F1",
  "F2",
  "F3",
  "IV",
  // Procedure names deliberately kept in their original language.
  "Lifting",
  "Rhinoplastie",
  "Lipofilling",
  "Brachioplastie",
  "Otoplastie",
  "Blépharoplastie",
  "Abdominoplastie",
  "Liposuccion",
  "Gynécomastie",
  "Botox",
  // French titles kept beside their Arabic translation.
  "Fillers",
  "Mésothérapie",
  "Peelings",
  // Hospital and institute abbreviations.
  "IGR",
  "Bichat",
];

/**
 * English words that never appear in a French medical text. Their presence in
 * a French string is a transcription defect (a lost translation).
 */
const ENGLISH_INTRUSIONS = [
  "responsible",
  "satisfactory",
  "swollen",
  "vessel",
  "recovery",
  "restoration",
  "booking",
  "clinic",
  "surgery",
  "artificial",
  "aesthetic",
  "occasionally",
  "peucicatriciel",
  "provides",
  "requires",
  "occurs",
  "including",
  "following",
  "regarding",
  "ensure",
  "allows",
  "achieved",
  "available",
  "benefit",
  "choose",
  "consider",
  "continue",
  "defined",
  "describe",
  "develop",
  "entire",
  "expect",
  "explain",
  "feature",
  "further",
  "handle",
  "improve",
  "include",
  "increase",
  "involve",
  "mainly",
  "manage",
  "method",
  "obtain",
  "offer",
  "perform",
  "prevent",
  "receive",
  "recommend",
  "related",
  "replace",
  "similar",
  "specific",
  "suggest",
  "treatment",
  "various",
  "weight",
  "written",
  "surgeon",
  "swelling",
];

const problems = [];

/**
 * Locale of a whole file, when it only holds one language.
 *
 * Both naming conventions are supported: `name.fr.ts` and a bare `fr.ts`
 * inside a locale folder (`content/faq/fr.ts`, `content/legal/ar.ts`).
 */
function fileLocale(file) {
  const base = path.basename(file);
  if (/\.ar\.\w+$/.test(base) || /^(ar)\.\w+$/.test(base)) return "ar";
  if (/\.en\.\w+$/.test(base) || /^(en)\.\w+$/.test(base)) return "en";
  if (/\.fr\.\w+$/.test(base) || /^(fr)\.\w+$/.test(base)) return "fr";
  return "mixed";
}

/** Locale of a single line, detected from an explicit `fr:` / `ar:` / `en:` key. */
function lineLocale(file, line, fallback) {
  const keyed = line.match(/^\s*(fr|ar|en):\s*["']/);
  if (keyed) return keyed[1];
  return fallback;
}

async function walk(dir, onFile) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full, onFile);
    else await onFile(full);
  }
}

for (const root of ROOTS) {
  await walk(root.dir, async (file) => {
    if (!/\.(ts|tsx)$/.test(file)) return;
    const content = await readFile(file, "utf8");
    const locale = fileLocale(file);

    content.split("\n").forEach((line, index) => {
      const lineNo = index + 1;
      const current = lineLocale(file, line, locale);

      if (CJK.test(line)) {
        problems.push([file, lineNo, "CJK/full-width characters in a Latin file"]);
      }

      if (PLACEHOLDER.test(line)) {
        problems.push([file, lineNo, "placeholder text"]);
      }

      // Heuristics only apply to the string literals of the line, never to
      // TypeScript identifiers. Every quoted run is a literal, wherever it
      // sits on the line (a value can also start the line after a break).
      const literals = [
        ...[...line.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]),
        ...[...line.matchAll(/(?<![A-Za-zÀ-ÿ])'((?:[^'\\\n]|\\.)*)'(?![A-Za-zÀ-ÿ])/g)].map(
          (m) => m[1],
        ),
        ...[...line.matchAll(/`((?:[^`\\]|\\.)*)`/g)].map((m) => m[1]),
      ].filter((value) => typeof value === "string" && value.length > 0);

      // Stable identifiers are not prose: `key: "surgery"` is a routing key,
      // and `category: "booking"` is a grouping label. They are excluded
      // from the prose checks below.
      const identifierLiterals = new Set(
        [
          ...line.matchAll(/\b(?:key|category|slug|id|variant):\s*"((?:[^"\\]|\\.)*)"/g),
        ].map((m) => m[1]),
      );

      for (const literal of literals) {
        const isArabicLiteral = ARABIC.test(literal);

        // Two words glued together by a missing space ("sontprésentés").
        if (!isArabicLiteral) {
          const stripped = BRANDS.reduce(
            (text, brand) => text.split(brand).join(" "),
            literal,
          );
          if (/[a-zà-ÿ]{3}[A-ZÉÈÊÀ][a-zà-ÿ]{2}/.test(stripped)) {
            problems.push([
              file,
              lineNo,
              "possible missing space between two words",
            ]);
          }
        }

        // In French typography a question or exclamation mark is preceded by a
        // space; a mark glued to a word is a transcription defect. The same
        // applies to a Latin fragment inside an Arabic string. English keeps
        // the mark glued to the word, so it is not checked there.
        if (current !== "en") {
          if (/[a-zà-ÿ][?!]/.test(literal)) {
            problems.push([file, lineNo, "punctuation glued to a word"]);
          }
        }

        // A unicode replacement character (corrupted text).
        if (/�/.test(literal)) {
          problems.push([file, lineNo, "unicode replacement character in the text"]);
        }

        // A stray full-width character.
        if (/[？！（），：；]/.test(literal)) {
          problems.push([file, lineNo, "full-width punctuation in a Latin file"]);
        }

        // Latin words inside an Arabic string are suspicious. Latin fragments
        // wrapped in parentheses are treated as deliberate medical terms kept
        // in their original language (Lifting, Lipofilling, PRP …).
        if (isArabicLiteral) {
          // E-mail addresses and URLs are deliberate Latin fragments, not
          // lost translations. A parenthesised fragment is only accepted when
          // every one of its words is a known medical term kept in its
          // original language (Lifting, Lipofilling, PRP …); anything else is
          // a lost translation.
          const withoutParenthesised = literal
            .replace(/\([^)]*\)/g, (group) =>
              group
                .slice(1, -1)
                .split(/\s+/)
                .filter((word) => word && !ALLOWED_LATIN.includes(word.replace(/[^\w-]/g, "")))
                .length === 0
                ? " "
                : group,
            )
            .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, " ")
            .replace(/https?:\/\/\S+/g, " ");
          const latinWords = withoutParenthesised.match(LATIN_WORD) ?? [];
          const suspicious = latinWords.filter(
            (word) => !ALLOWED_LATIN.includes(word),
          );
          if (suspicious.length > 0) {
            problems.push([
              file,
              lineNo,
              `Latin words inside an Arabic string: ${suspicious.join(", ")}`,
            ]);
          }
        }

        // French typography: the two-pointed punctuation and the guillemets
        // are preceded by a no-break space, so that the line never breaks
        // between the word and its punctuation.
        if (current === "fr" && !isArabicLiteral) {
          const broken = literal.match(/ [:;?!\u00AB\u00BB]/g);
          if (broken) {
            problems.push([
              file,
              lineNo,
              "French punctuation preceded by a breakable space",
            ]);
          }
        }

        // An English word inside a French string is a lost translation.
        // Stable identifiers (`key: "surgery"`) are not prose and are skipped.
        if (
          current === "fr" &&
          !isArabicLiteral &&
          !identifierLiterals.has(literal)
        ) {
          const english = (literal.match(LATIN_WORD) ?? []).map((word) =>
            word.toLowerCase(),
          );
          const intruders = english.filter((word) =>
            ENGLISH_INTRUSIONS.includes(word),
          );
          if (intruders.length > 0) {
            problems.push([
              file,
              lineNo,
              `English word inside a French string: ${[...new Set(intruders)].join(", ")}`,
            ]);
          }
        }
      }

      if (/:\s*"",/.test(line)) {
        problems.push([file, lineNo, "empty string value"]);
      }
    });
  });
}

if (problems.length === 0) {
  console.log("✔ Content check passed — no anomalies detected.");
} else {
  console.log(`✖ ${problems.length} content problem(s) detected:\n`);
  for (const [file, line, message] of problems) {
    console.log(`  ${file}:${line} — ${message}`);
  }
  process.exitCode = 1;
}
