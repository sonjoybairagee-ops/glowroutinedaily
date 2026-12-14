/**
 * Generate a branded 1200×630 Open Graph card for every post.
 *
 * Social networks crop portrait images badly, so each post gets a landscape
 * card with its title, category kicker and a thumbnail of the 1000×1500 chart.
 * The chart itself is still used for Pinterest rich pins and the download page.
 *
 * Output: public/og/<slug>.png
 * Run:    npm run og:generate (also runs automatically before dev/build)
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import sharp from "sharp";

const root = process.cwd();
const postsDir = path.join(root, "content", "posts");
const chartsDir = path.join(root, "public", "charts");
const outDir = path.join(root, "public", "og");

const WIDTH = 1200;
const HEIGHT = 630;

const CATEGORY_KICKERS = {
  "skincare-routine": "SKINCARE ROUTINE",
  "korean-skincare": "KOREAN SKINCARE",
  "skin-concerns": "SKIN CONCERNS",
  "hair-care": "HAIR CARE",
  "body-care-glow-up": "BODY CARE & GLOW-UP",
  "makeup-beauty": "MAKEUP & BEAUTY",
};

const TITLE_SIZES = [58, 52, 46, 42, 38, 34];
const TITLE_MAX_WIDTH = 600;
const TITLE_MAX_LINES = 3;

function escapeXml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** Rough Georgia-bold text width in px at a given font size. */
function titleWidth(text, size) {
  let width = 0;
  for (const ch of text) {
    if (/[iljtrf ]/.test(ch)) width += size * 0.34;
    else if (/[mwMW]/.test(ch)) width += size * 0.82;
    else if (/[A-Z]/.test(ch)) width += size * 0.64;
    else width += size * 0.5;
  }
  return width;
}

/** Greedy word-wrap; returns null when the text cannot fit the line limit. */
function wrapTitle(text, size, maxWidth, maxLines) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (current && titleWidth(next, size) > maxWidth) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);

  if (lines.length > maxLines) return null;
  return lines.every((line) => titleWidth(line, size) <= maxWidth) ? lines : null;
}

/** Strip a trailing "(Chart)" style suffix for a cleaner card title. */
function displayTitle(raw) {
  return raw
    .replace(/\s*\((?:Chart|Simple Chart|Beginner Friendly)\)\s*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

async function buildCard({ title, kicker, chartPath }) {
  let lines = [title];
  let size = TITLE_SIZES[TITLE_SIZES.length - 1];

  for (const candidate of TITLE_SIZES) {
    const wrapped = wrapTitle(title, candidate, TITLE_MAX_WIDTH, TITLE_MAX_LINES);
    if (wrapped) {
      lines = wrapped;
      size = candidate;
      break;
    }
  }

  const lineHeight = Math.round(size * 1.14);
  // Vertically centre the title block between the kicker and the footer.
  const firstBaseline = { 1: 330, 2: 300, 3: 270 }[lines.length] ?? 270;
  const titleMarkup = lines
    .map(
      (line, index) =>
        `<text x="72" y="${firstBaseline + index * lineHeight}" font-family="Georgia,serif" font-size="${size}" font-weight="bold" fill="#3e3436">${escapeXml(line)}</text>`,
    )
    .join("\n");

  const dividerY = firstBaseline + (lines.length - 1) * lineHeight + 48;

  const background = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
<rect width="${WIDTH}" height="${HEIGHT}" fill="#fbf6f0"/>
<circle cx="1052" cy="66" r="150" fill="#f3e2d8" opacity="0.7"/>
<circle cx="46" cy="600" r="120" fill="#e8b4b8" opacity="0.16"/>
<text x="132" y="86" font-family="Arial,sans-serif" font-size="24" font-weight="bold" letter-spacing="3" fill="#3e3436">THE SKIN CHART</text>
<text x="72" y="170" font-family="Arial,sans-serif" font-size="20" font-weight="bold" letter-spacing="5" fill="#c06572">${escapeXml(kicker)}</text>
${titleMarkup}
<line x1="72" y1="${dividerY}" x2="748" y2="${dividerY}" stroke="#e8b4b8" stroke-width="2"/>
<text x="72" y="566" font-family="Georgia,serif" font-size="23" font-weight="bold" fill="#c06572">theskinchart.com</text>
<text x="72" y="600" font-family="Arial,sans-serif" font-size="17" fill="#8a7d80">Simple skincare &amp; hair care routines · Free printable charts</text>
<rect x="834" y="108" width="304" height="450" rx="24" fill="#e6d2c8" opacity="0.6"/>
<rect x="824" y="100" width="304" height="450" rx="24" fill="#ffffff" stroke="#e8b4b8" stroke-width="2"/>
</svg>`;

  const chart = await sharp(chartPath)
    .resize(292, 438, { fit: "cover", position: "top" })
    .png()
    .toBuffer();

  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="292" height="438"><rect width="292" height="438" rx="18" fill="#ffffff"/></svg>`,
  );
  const roundedChart = await sharp(chart)
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();

  return sharp(Buffer.from(background))
    .composite([
      { input: roundedChart, left: 830, top: 106 },
      { input: logoBuffer, left: 66, top: 52 },
    ])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

let logoBuffer;
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

logoBuffer = await sharp(path.join(root, "public", "logo.png"))
  .resize(48, 48, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer();

const posts = fs
  .readdirSync(postsDir)
  .filter((file) => /\.mdx?$/.test(file))
  .map((file) => {
    const slug = file.replace(/\.mdx?$/, "");
    const fullPath = path.join(postsDir, file);
    const { data } = matter(fs.readFileSync(fullPath, "utf8"));
    return {
      slug,
      fullPath,
      title: String(data.title ?? slug),
      category: String(data.category ?? "skincare-routine"),
      chartImage: data.chartImage ? String(data.chartImage) : undefined,
    };
  });

let created = 0;
let skipped = 0;

for (const post of posts) {
  const outPath = path.join(outDir, `${post.slug}.png`);
  const chartName = post.chartImage ? path.basename(post.chartImage).replace(/\.svg$/i, ".png") : null;
  const chartPath = chartName ? path.join(chartsDir, chartName) : null;

  if (!chartPath || !fs.existsSync(chartPath)) {
    console.warn(`skip ${post.slug}: no chart PNG`);
    skipped++;
    continue;
  }

  if (fs.existsSync(outPath)) {
    const outTime = fs.statSync(outPath).mtimeMs;
    const postTime = fs.statSync(post.fullPath).mtimeMs;
    const chartTime = fs.statSync(chartPath).mtimeMs;
    if (outTime >= postTime && outTime >= chartTime) {
      skipped++;
      continue;
    }
  }

  const png = await buildCard({
    title: displayTitle(post.title),
    kicker: CATEGORY_KICKERS[post.category] ?? "SKINCARE ROUTINE",
    chartPath,
  });

  fs.writeFileSync(outPath, png);
  created++;
  console.log(`og ${post.slug}.png`);
}

console.log(`OG cards: ${created} generated, ${skipped} up to date.`);
