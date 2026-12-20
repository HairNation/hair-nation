// Builds the web images in public/images from the originals in /images.
// Run again after replacing a source photo: node scripts/prepare-images.mjs
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const out = "public/images";
const src = (time) => `images/WhatsApp Image 2026-12-20 at ${time}.jpeg`;

async function crop(time, name, box, width) {
  let img = sharp(src(time));
  if (box) {
    const [left, top, w, h] = box;
    img = img.extract({ left, top, width: w, height: h });
  }
  if (width) img = img.resize({ width, withoutEnlargement: true });
  await img.sharpen({ sigma: 0.7 }).webp({ quality: 90 }).toFile(`${out}/${name}.webp`);
}

// The logo is a single colour on a flat pale blue, so the red channel gives a clean alpha mask.
async function logo() {
  const { data, info } = await sharp("images/logo.jpeg").removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const bg = data[0];
  const ink = 40;
  const rgba = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const a = Math.min(1, Math.max(0, (bg - data[i * info.channels] - 14) / (bg - ink - 40)));
    rgba.set([13, 138, 112, Math.round(a * 255)], i * 4);
  }
  await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim()
    .png()
    .toFile(`${out}/logo.png`);
}

await mkdir(out, { recursive: true });
await logo();

// Before / after pairs: [time, left half, right half, name of left, name of right]
const pairs = [
  ["12.20.53 PM", [8, 26, 474, 486], [488, 26, 476, 486], "r1-before", "r1-after"],
  ["12.20.53 PM (1)", [96, 44, 432, 582], [548, 44, 404, 582], "r2-before", "r2-after"],
  ["12.20.52 PM", [14, 0, 340, 350], [364, 0, 336, 350], "r3-before", "r3-after"],
  ["12.20.51 PM (1)", [8, 2, 346, 322], [364, 2, 354, 322], "r4-before", "r4-after"],
  ["12.20.52 PM (1)", [10, 14, 368, 576], [396, 14, 374, 576], "r5-before", "r5-after"],
  // In this photo the "after" portrait is on the left.
  ["12.20.52 PM (2)", [40, 40, 390, 640], [434, 200, 368, 590], "r6-after", "r6-before"],
];
for (const [time, a, b, nameA, nameB] of pairs) {
  await crop(time, nameA, a);
  await crop(time, nameB, b);
}

// Hero comparison slider: the two studio portraits, cropped so the eyes line up.
async function hero() {
  const file = src("12.20.52 PM (2)");
  // Paint over the sliver of the neighbouring portrait that falls inside the "before" crop.
  const patch = Buffer.from(
    '<svg width="843" height="843"><polygon points="395,300 420,300 420,480 440,590 468,645 508,703 500,728 455,752 395,792" fill="#fff"/></svg>'
  );
  const before = await sharp(file).composite([{ input: patch }]).png().toBuffer();
  // Same for the other portrait's ear at the right edge of the "after" crop.
  const edge = Buffer.from('<svg width="843" height="843"><rect x="417" y="100" width="14" height="540" fill="#fff"/></svg>');
  const after = await sharp(file).composite([{ input: edge }]).png().toBuffer();
  for (const [input, name, box] of [
    [after, "hero-after", { left: 40, top: 48, width: 390, height: 592 }],
    [before, "hero-before", { left: 408, top: 159, width: 408, height: 619 }],
  ]) {
    await sharp(input)
      .extract(box)
      .resize({ width: 780, height: 1184, kernel: "lanczos3" })
      .sharpen({ sigma: 0.9 })
      .webp({ quality: 90 })
      .toFile(`${out}/${name}.webp`);
  }
}
await hero();

// Results sliders: square crops placed so the two heads sit on top of each other as closely as the
// photos allow. Format: [time, "before" box, "after" box], each box [left, top, width, height].
const sliders = [
  ["12.20.53 PM", [27, 26, 455, 455], [499, 26, 455, 455]],
  ["12.20.53 PM (1)", [96, 44, 432, 432], [548, 60, 404, 404]],
  ["12.20.52 PM", [93, 8, 260, 260], [370, 8, 260, 260]],
  ["12.20.51 PM (1)", [12, 8, 270, 270], [403, 35, 283, 283]],
  ["12.20.52 PM (1)", [19, 52, 322, 322], [403, 53, 370, 370]],
];
for (const [i, [time, before, after]] of sliders.entries()) {
  await crop(time, `c${i + 1}-before`, before);
  await crop(time, `c${i + 1}-after`, after);
}

// The sixth slider reuses the hero portraits: their white background is widened to make a square.
for (const side of ["before", "after"]) {
  await sharp(`${out}/hero-${side}.webp`)
    .extract({ left: 0, top: 0, width: 780, height: 1040 })
    .extend({ left: 130, right: 130, background: "#fff" })
    .webp({ quality: 90 })
    .toFile(`${out}/c6-${side}.webp`);
}

await crop("12.12.38 PM", "system-lace-base", [0, 200, 768, 824]);
await crop("12.12.54 PM", "system-skin-hairline", [4, 120, 816, 690]);
await crop("12.13.15 PM", "system-styled", [0, 320, 960, 940]);
await crop("12.13.32 PM", "system-natural-brown", null, 900);
await crop("12.13.41 PM", "system-front-hairline", null, 900);
await crop("12.20.51 PM (2)", "system-mono-base", [0, 230, 900, 1140], 900);
await crop("12.20.51 PM", "application");

console.log("Images written to", out);
