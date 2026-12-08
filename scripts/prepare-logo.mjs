#!/usr/bin/env node
/**
 * Preparation of the logo of the practice.
 *
 * The logo is delivered as a single bitmap on an off-white background. The
 * background is removed here — the header of the site is white in the light
 * theme and dark in the dark one, so the mark has to be transparent — and the
 * derivatives used by the site are produced:
 *
 *   public/images/logo.webp      the complete logo, mark and initials
 *   public/images/logo-sm.webp   a small version of the complete logo
 *   public/images/logo-mark.webp the mark alone, used in the header
 *   src/app/icon.png             the favicon of the site
 *
 * Run it with:
 *
 *   node scripts/prepare-logo.mjs <source.png>
 */
import { existsSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SOURCE = process.argv[2] ?? "/tmp/arena-coding-uploads/image-1.png";
const IMAGES = path.join(process.cwd(), "public", "images");

if (!existsSync(SOURCE)) {
  console.error(`[logo] the source file does not exist: ${SOURCE}`);
  process.exit(1);
}

/** Colour of the background of the delivered file. */
const BACKGROUND = [249, 249, 247];

/**
 * Removes the background.
 *
 * The artwork is dark ink on a flat off-white ground: the distance to the
 * ground gives a smooth alpha channel, which keeps the anti-aliased edges
 * of the drawing.
 */
function cutOut() {
  return sharp(SOURCE)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
    .then(({ data, info }) => {
      const { width, height, channels } = info;

      for (let i = 0; i < width * height; i += 1) {
        const at = i * channels;
        const distance = Math.max(
          Math.abs(data[at] - BACKGROUND[0]),
          Math.abs(data[at + 1] - BACKGROUND[1]),
          Math.abs(data[at + 2] - BACKGROUND[2]),
        );

        // Below 5 the pixel is the ground; above 45 it is the full ink.
        const alpha = Math.round(
          Math.max(0, Math.min(1, (distance - 5) / 40)) * 255,
        );

        data[at + 3] = alpha;
      }

      return sharp(data, { raw: { width, height, channels } });
    });
}

/** Writes a transparent WebP of the complete logo. */
async function writeLogo() {
  const image = await cutOut();
  const meta = await image.metadata();
  const left = 69;
  const top = 24;
  const width = 568;
  const height = 685;

  await image
    .clone()
    .extract({ left, top, width, height })
    .webp({ quality: 92, alphaQuality: 100 })
    .toFile(path.join(IMAGES, "logo.webp"));

  await image
    .clone()
    .extract({ left, top, width, height })
    .resize({ width: 220 })
    .webp({ quality: 90, alphaQuality: 100 })
    .toFile(path.join(IMAGES, "logo-sm.webp"));

  return meta;
}

/** Writes the mark alone — the drawing of the profile, without the initials. */
async function writeMark() {
  const image = await cutOut();

  await image
    .clone()
    .extract({ left: 164, top: 24, width: 370, height: 514 })
    .webp({ quality: 92, alphaQuality: 100 })
    .toFile(path.join(IMAGES, "logo-mark.webp"));

  await image
    .clone()
    .extract({ left: 164, top: 24, width: 370, height: 514 })
    .resize({ width: 120 })
    .webp({ quality: 90, alphaQuality: 100 })
    .toFile(path.join(IMAGES, "logo-mark-sm.webp"));
}

/** Writes the favicon: the head of the profile, centred in a square. */
async function writeIcon() {
  const image = await cutOut();

  await image
    .clone()
    .extract({ left: 164, top: 24, width: 370, height: 470 })
    .resize({ width: 448, height: 448, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(process.cwd(), "src", "app", "icon.png"));
}

/**
 * Writes `favicon.ico`.
 *
 * The container holds PNG images, which every current browser reads. The
 * legacy file of the project is replaced by the mark of the practice.
 */
async function writeFavicon() {
  const sizes = [32, 16];
  const payloads = [];

  for (const size of sizes) {
    payloads.push(
      await sharp(path.join(process.cwd(), "src", "app", "icon.png"))
        .resize(size, size, {
          fit: "contain",
          background: { r: 0, g: 0, b: 0, alpha: 0 },
        })
        .png()
        .toBuffer(),
    );
  }

  const header = Buffer.alloc(6 + 16 * payloads.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(payloads.length, 4);

  let offset = header.length;
  payloads.forEach((payload, index) => {
    const entry = 6 + 16 * index;
    header.writeUInt8(sizes[index], entry);
    header.writeUInt8(sizes[index], entry + 1);
    header.writeUInt8(0, entry + 2);
    header.writeUInt8(0, entry + 3);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(payload.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += payload.length;
  });

  writeFileSync(
    path.join(process.cwd(), "src", "app", "favicon.ico"),
    Buffer.concat([header, ...payloads]),
  );
}

await writeLogo();
await writeMark();
await writeIcon();
await writeFavicon();

console.log(
  "[logo] logo.webp, logo-sm.webp, logo-mark.webp, logo-mark-sm.webp, src/app/icon.png and src/app/favicon.ico written.",
);
