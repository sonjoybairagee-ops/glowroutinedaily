/**
 * Generate the PWA / apple-touch icons from the logo.
 * Run: npm run icons:generate
 */
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const logo = path.join(root, "public", "logo.png");
const cream = { r: 251, g: 246, b: 240, alpha: 1 };

const targets = [
  { file: "icon-192.png", size: 192, padding: 0.16 },
  { file: "icon-512.png", size: 512, padding: 0.16 },
  { file: "icon-maskable-512.png", size: 512, padding: 0.3 },
  { file: "apple-touch-icon.png", size: 180, padding: 0.12 },
];

for (const { file, size, padding } of targets) {
  const inner = Math.round(size * (1 - padding * 2));
  const logoBuffer = await sharp(logo)
    .resize(inner, inner, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: cream,
    },
  })
    .composite([{ input: logoBuffer, gravity: "center" }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(root, "public", file));

  console.log(`icon ${file} (${size}×${size})`);
}
