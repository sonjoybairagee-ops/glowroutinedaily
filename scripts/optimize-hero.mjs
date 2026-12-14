/**
 * Generate compressed AVIF + WebP versions of the hero images.
 *
 * Originals are 1024×682 (already under the 1200px cap), so we never upscale:
 * the hero slider serves these files through <picture>, with the JPG as the
 * fallback for very old browsers.
 *
 * Run: npm run hero:optimize
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const heroDir = path.join(process.cwd(), "public", "hero");
const MAX_WIDTH = 1200;

const files = fs
  .readdirSync(heroDir)
  .filter((file) => /\.jpe?g$/i.test(file))
  .sort();

if (!files.length) {
  console.warn("No hero JPGs found in public/hero.");
  process.exit(0);
}

let total = 0;

for (const file of files) {
  const input = path.join(heroDir, file);
  const base = file.replace(/\.jpe?g$/i, "");
  const metadata = await sharp(input).metadata();
  const width = Math.min(metadata.width ?? MAX_WIDTH, MAX_WIDTH);

  const resized = () => sharp(input).resize({ width, withoutEnlargement: true });

  const avifPath = path.join(heroDir, `${base}.avif`);
  const webpPath = path.join(heroDir, `${base}.webp`);

  await resized()
    .avif({ quality: 50, effort: 6, chromaSubsampling: "4:2:0" })
    .toFile(avifPath);
  await resized().webp({ quality: 68, effort: 5 }).toFile(webpPath);

  const avifSize = fs.statSync(avifPath).size;
  const webpSize = fs.statSync(webpPath).size;
  total += avifSize;
  console.log(
    `${base}: ${width}px — avif ${(avifSize / 1024).toFixed(0)}KB, webp ${(webpSize / 1024).toFixed(0)}KB`,
  );
}

console.log(`AVIF total: ${(total / 1024).toFixed(0)}KB (target ≈150KB)`);
