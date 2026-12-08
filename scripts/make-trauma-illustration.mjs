/**
 * =============================================================
 *  SPECIALTY ILLUSTRATION — MAXILLOFACIAL TRAUMA SURGERY
 * =============================================================
 *  A fractured mandible reduced with a miniplate, drawn in the
 *  same visual language as the other illustrations of the site:
 *  navy ink line work on a warm sand ground, teal accents for
 *  the fracture line and the osteosynthesis hardware.
 *
 *  The lower teeth are seated in the alveolar margin, the body
 *  of the mandible is crossed by a fracture line, and a plate
 *  with screws bridges it — exactly what the traumatology
 *  page describes.
 * =============================================================
 */
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const W = 1376;
const H = 768;

const INK = "#2A3550";
const TEAL = "#3FA9A0";

/* -------------------------------------------------------------
 *  Geometry — lateral view of the mandible, chin to the left.
 *  ------------------------------------------------------------- */

/** Alveolar margin: the line on which the lower teeth are seated. */
const MARGIN_START = { x: 498, y: 442 };
const MARGIN_END = { x: 898, y: 404 };
const MARGIN_SLOPE = (MARGIN_END.y - MARGIN_START.y) / (MARGIN_END.x - MARGIN_START.x);
const marginY = (x) => MARGIN_START.y + (x - MARGIN_START.x) * MARGIN_SLOPE;

/** Outline of the mandible: condylar head, ramus, body, symphysis. */
const MANDIBLE = `
M 872 252
C 876 214 896 186 926 180
C 956 174 980 190 982 214
C 984 236 962 252 936 252
C 924 252 914 248 908 240
C 904 286 900 344 898 402
C 858 400 800 404 742 412
C 668 420 596 428 540 434
C 518 436 504 442 498 452
C 492 462 494 476 502 484
C 526 500 570 506 626 508
C 690 510 756 504 812 492
C 846 484 864 470 872 452
C 864 400 860 320 872 252
Z`;

/** Jagged fracture line crossing the body of the mandible. */
const FRACTURE = `
M 686 426
L 676 446 L 690 464 L 678 488 L 688 502`;

/** The miniplate bridging the fracture, laid along the body. */
const PLATE = `
M 622 484
L 636 462
L 792 444
L 798 466
L 638 486
Z`;

/** Screws of the plate: each one crosses the plate and bites the bone. */
const SCREWS = [
  { x: 654, y: 472 },
  { x: 700, y: 466 },
  { x: 744, y: 460 },
  { x: 780, y: 455 },
];

/** Fine hatching giving the bone its depth. */
const HATCH = `
M 520 470 l 62 -12
M 528 488 l 62 -12
M 570 462 l 62 -12
M 578 480 l 62 -12
M 626 452 l 62 -12
M 634 470 l 62 -12
M 636 488 l 60 -12
M 686 444 l 62 -12
M 694 462 l 62 -12
M 692 480 l 60 -12
M 742 436 l 62 -12
M 748 454 l 62 -12
M 746 472 l 60 -12
M 794 428 l 62 -12
M 800 446 l 60 -12
M 848 420 l 56 -12
M 852 438 l 54 -12
M 878 404 l 30 -12
M 878 424 l 30 -12
M 928 196 l 42 18
M 924 222 l 40 18
M 920 252 l 38 18
M 888 300 l 40 18
M 880 336 l 40 18
M 876 372 l 40 18`;

/** Contour strokes describing the condyle, the neck and the chin. */
const DEPTH = `
M 906 196 q 36 -12 66 4
M 902 218 q 36 -12 66 4
M 900 240 q 32 -10 58 4
M 884 286 q -6 32 -6 60
M 878 352 q 4 26 4 46
M 512 458 q 30 -12 62 -14
M 826 412 q 26 -8 52 -8`;

/* ----- Teeth of the lower arch ----- */
const TEETH = [];
{
  // Front incisors are small, the molars at the back are broad.
  const spec = [
    { x: 512, w: 30, h: 44 },
    { x: 544, w: 30, h: 46 },
    { x: 576, w: 32, h: 48 },
    { x: 610, w: 34, h: 50 },
    { x: 646, w: 36, h: 52 },
    { x: 684, w: 36, h: 54 },
    { x: 722, w: 36, h: 54 },
    { x: 760, w: 34, h: 50 },
    { x: 796, w: 32, h: 46 },
    { x: 830, w: 30, h: 42 },
    { x: 862, w: 26, h: 38 },
  ];
  for (const t of spec) {
    const base = marginY(t.x) + 2;
    const top = base - t.h;
    TEETH.push(
      `M ${t.x} ${base} L ${t.x + t.w} ${base - 1} L ${t.x + t.w - 1} ${top + 3} ` +
        `Q ${t.x + t.w / 2} ${top - 2} ${t.x + 1} ${top + 3} Z`,
    );
  }
}

/* -------------------------------------------------------------
 *  Rendering
 *  ------------------------------------------------------------- */

const screws = SCREWS.map(
  (s) =>
    `<g><circle cx="${s.x}" cy="${s.y}" r="5.4" fill="#FCF8EA" stroke="${TEAL}" stroke-width="2.2"/>` +
    `<path d="M ${s.x - 3} ${s.y} L ${s.x + 3} ${s.y}" stroke="${TEAL}" stroke-width="1.6" stroke-linecap="round"/></g>`,
).join("\n    ");

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="paper" cx="48%" cy="42%" r="80%">
      <stop offset="0%" stop-color="#FCF7E7"/>
      <stop offset="68%" stop-color="#F7F1DC"/>
      <stop offset="100%" stop-color="#EDE3C8"/>
    </radialGradient>
    <clipPath id="boneClip">
      <path d="${MANDIBLE}"/>
    </clipPath>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#paper)"/>

  <g transform="translate(-491 -162) scale(1.6)">
    <!-- The bone -->
    <g fill="none" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">
      <path d="${MANDIBLE}" fill="#FCF8EA"/>
    </g>

    <!-- Hatching and contour strokes, clipped to the bone -->
    <g clip-path="url(#boneClip)" stroke="${INK}" stroke-width="1" fill="none"
       opacity="0.5" stroke-linecap="round">
      <path d="${HATCH}"/>
      <path d="${DEPTH}"/>
    </g>

    <!-- Teeth of the lower arch -->
    <g fill="#FCF8EA" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round">
      ${TEETH.map((d) => `<path d="${d}"/>`).join("\n      ")}
    </g>

    <!-- The fracture -->
    <path d="${FRACTURE}" fill="none" stroke="${TEAL}" stroke-width="2.4"
          stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="9 7"/>

    <!-- The osteosynthesis plate -->
    <g>
      <path d="${PLATE}" fill="${TEAL}" fill-opacity="0.14" stroke="${TEAL}"
            stroke-width="2" stroke-linejoin="round"/>
      ${screws}
    </g>

  </g>
</svg>`;

const outDir = path.join(process.cwd(), "public", "images");
await mkdir(outDir, { recursive: true });

const svgPath = path.join(outDir, "specialite-chirurgie-traumatologique.svg");
await writeFile(svgPath, svg, "utf8");

for (const suffix of ["", "-sm"]) {
  const target = path.join(outDir, `specialite-chirurgie-traumatologique${suffix}.webp`);
  await sharp(Buffer.from(svg))
    .resize(suffix === "" ? { width: 1376 } : { width: 688 })
    .webp({ quality: suffix === "" ? 84 : 80 })
    .toFile(target);
  console.log("written", target);
}
console.log("written", svgPath);
