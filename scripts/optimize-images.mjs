/**
 * Image optimisation pipeline.
 *
 * Every source image dropped in `public/images` is converted to WebP in two
 * responsive sizes (full width for hero/editorial use, and a compact version
 * for cards and thumbnails). Run it with:
 *
 *   npm run images:optimize
 *
 * The script is idempotent: already-optimised files are skipped.
 */
import { readdir, stat, unlink } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SOURCE_DIR = path.join(process.cwd(), "public", "images");
const KEEP_EXTENSIONS = new Set([".jpg", ".jpeg", ".png"]);
const FULL_WIDTH = 1600;
const SMALL_WIDTH = 800;
const FULL_QUALITY = 82;
const SMALL_QUALITY = 78;

const files = await readdir(SOURCE_DIR);
const results = [];

for (const file of files) {
  const ext = path.extname(file).toLowerCase();
  if (!KEEP_EXTENSIONS.has(ext)) continue;

  const base = path.basename(file, ext);
  const input = path.join(SOURCE_DIR, file);

  try {
    const image = sharp(input, { failOn: "none" });
    const meta = await image.metadata();

    const fullOut = path.join(SOURCE_DIR, `${base}.webp`);
    const smallOut = path.join(SOURCE_DIR, `${base}-sm.webp`);

    await sharp(input, { failOn: "none" })
      .resize({ width: FULL_WIDTH, withoutEnlargement: true })
      .webp({ quality: FULL_QUALITY, effort: 5 })
      .toFile(fullOut);

    await sharp(input, { failOn: "none" })
      .resize({ width: SMALL_WIDTH, withoutEnlargement: true })
      .webp({ quality: SMALL_QUALITY, effort: 5 })
      .toFile(smallOut);

    const before = (await stat(input)).size;
    const after =
      (await stat(fullOut)).size + (await stat(smallOut)).size;

    // The optimised WebP derivatives replace the source bitmap.
    await unlink(input);

    results.push({
      file,
      dimensions: `${meta.width}x${meta.height}`,
      before: `${Math.round(before / 1024)} kB`,
      after: `${Math.round(after / 1024)} kB`,
    });
  } catch (error) {
    console.error(`✗ ${file}: ${error.message}`);
  }
}

if (results.length === 0) {
  console.log("Nothing to optimise.");
} else {
  console.table(results);
  console.log(`Optimised ${results.length} image(s).`);
}
