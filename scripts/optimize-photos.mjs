// Turns the couple's original photos into web-ready story images and writes
// public/story/manifest.json, which the invitation reads on load.
//
//   npm run photos
//
// Drop the originals in public/story (any .jpg/.jpeg/.png name that matches
// lib/data.ts works). Requires ffmpeg on your machine: https://ffmpeg.org
import { copyFileSync, existsSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { basename, extname, join } from "node:path";
import { spawnSync } from "node:child_process";

const dir = process.env.PHOTO_DIR || "public/story";
const width = Number(process.env.PHOTO_WIDTH || 1100);
const quality = Number(process.env.PHOTO_QUALITY || 82);
const raw = [".jpg", ".jpeg", ".png", ".webp"];
const webpName = (file) =>
  `${basename(file, extname(file)).replace(/[()]/g, "").trim().replace(/\s+/g, "-").toLowerCase()}.webp`;

if (!existsSync(dir)) {
  console.error(`No folder at ${dir}. Create it and add the photos first.`);
  process.exit(1);
}

const files = readdirSync(dir).filter(
  (file) => raw.includes(extname(file).toLowerCase()) && !file.startsWith("placeholder"),
);
if (!files.length) {
  console.error(`No images found in ${dir}.`);
  process.exit(1);
}

const hasFfmpeg = spawnSync("ffmpeg", ["-version"], { stdio: "ignore" }).status === 0;
if (!hasFfmpeg) {
  console.error(
    "ffmpeg is needed to shrink the photos for phones.\n" +
      "Install it, or export 1100px-wide .webp files yourself, then run this again.",
  );
  process.exit(1);
}

const produced = [];
let failed = 0;

for (const file of files) {
  const target = webpName(file);
  const outPath = join(dir, target);
  const srcPath = join(dir, file);

  if (extname(file).toLowerCase() === ".webp") {
    if (file !== target) copyFileSync(srcPath, outPath);
    produced.push(target);
    continue;
  }

  const result = spawnSync(
    "ffmpeg",
    ["-y", "-i", srcPath, "-vf", `scale='min(${width},iw)':-2`, "-quality", String(quality), "-compression_level", "5", outPath],
    { stdio: "ignore" },
  );

  if (result.status === 0 && existsSync(outPath) && statSync(outPath).size > 0) {
    produced.push(target);
  } else {
    failed += 1;
    console.warn(`Could not convert ${file}`);
  }
}

const uniqueProduced = [...new Set(produced)].sort((a, b) =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }),
);
writeFileSync(join(dir, "manifest.json"), `${JSON.stringify(uniqueProduced)}\n`);
console.log(`Wrote ${uniqueProduced.length} photos to ${dir}/manifest.json at ${width}px wide.`);
if (failed) {
  console.warn(`${failed} photo(s) could not be converted — check they open normally.`);
  process.exitCode = 1;
}
