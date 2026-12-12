import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const chartsDir = path.join(process.cwd(), "public", "charts");

if (!fs.existsSync(chartsDir)) {
  console.log("No public/charts directory found.");
  process.exit(0);
}

const svgFiles = fs.readdirSync(chartsDir).filter((f) => f.endsWith(".svg"));
let count = 0;

for (const file of svgFiles) {
  const svgPath = path.join(chartsDir, file);
  const pngPath = path.join(chartsDir, file.replace(/\.svg$/, ".png"));

  await sharp(svgPath, { density: 144 })
    .resize(1000, 1500, { fit: "contain", background: "#fbf6f0" })
    .png({ compressionLevel: 9 })
    .toFile(pngPath);

  count++;
}

console.log(`Generated ${count} PNG chart(s) in public/charts/.`);
