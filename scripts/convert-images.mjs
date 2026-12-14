/**
 * Image conversion script — converts PNG project screenshots to WebP.
 *
 * Requirements: sharp must be installed (npm install -D sharp)
 * Usage:        node scripts/convert-images.mjs
 *
 * This script converts the PNG files in /public to WebP at quality 85,
 * which typically reduces file size by 60-80% with no visible quality loss.
 * The original PNGs are kept as fallbacks.
 *
 * After running, update SelectedWorks.tsx to use the .webp paths.
 */

import { createRequire } from "module";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { existsSync } from "fs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);

const publicDir = join(__dirname, "..", "public");

const images = [
  "tradelab.png",
  "LocalLearn.png",
  "Autoshorts.png",
  "rahiboothouse.png",
  "voiceterminal.png",
];

async function run() {
  let sharp;
  try {
    sharp = require("sharp");
  } catch {
    console.error(
      "\n❌  sharp is not installed.\n" +
      "   Run:  npm install -D sharp\n" +
      "   Then: node scripts/convert-images.mjs\n"
    );
    process.exit(1);
  }

  console.log("Converting PNG → WebP (quality 85)...\n");
  for (const file of images) {
    const src = join(publicDir, file);
    const dest = join(publicDir, file.replace(/\.png$/i, ".webp"));
    if (!existsSync(src)) {
      console.warn(`  ⚠  Skipping ${file} — not found`);
      continue;
    }
    const info = await sharp(src)
      .webp({ quality: 85, effort: 6 })
      .toFile(dest);
    const srcSize = (await import("fs")).statSync(src).size;
    const saving = (((srcSize - info.size) / srcSize) * 100).toFixed(1);
    console.log(`  ✓  ${file} → ${file.replace(/\.png$/i, ".webp")}  (${saving}% smaller)`);
  }
  console.log("\nDone. Update SelectedWorks.tsx image paths from .png → .webp");
}

run();
