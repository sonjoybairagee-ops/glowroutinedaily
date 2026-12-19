/**
 * Generate branded 1200×630 JPEG cover images for posts that do not have a
 * cover yet, and add the matching `coverImage` field to their frontmatter.
 *
 * Matches the gradient "THE SKIN CHART" covers used by newer batches:
 * pastel gradient, pill badge, bold wrapped title, three checked keyword
 * lines, footer and two white decorative circles.
 *
 * Output: public/images/<slug>.jpg
 * Run:    npm run covers:generate
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import sharp from "sharp";

const root = process.cwd();
const postsDir = path.join(root, "content", "posts");
const imagesDir = path.join(root, "public", "images");

const WIDTH = 1200;
const HEIGHT = 630;

const PALETTES = [
  { from: "#ffedd5", to: "#fed7aa", ink: "#7c2d12" }, // peach
  { from: "#dcfce7", to: "#bbf7d0", ink: "#14532d" }, // green
  { from: "#fce7f3", to: "#fbcfe8", ink: "#831843" }, // pink
  { from: "#fef9c3", to: "#fef08a", ink: "#713f12" }, // yellow
  { from: "#dbeafe", to: "#bfdbfe", ink: "#1e3a8a" }, // blue
  { from: "#ede9fe", to: "#ddd6fe", ink: "#4c1d95" }, // purple
];

const TITLE_SIZE = 68;
const TITLE_LINE_HEIGHT = 78;
const TITLE_FIRST_BASELINE = 220;
const TITLE_MAX_WIDTH = 1050;
const TITLE_MAX_LINES = 3;

const CHECK_SIZE = 32;
const CHECK_LINE_HEIGHT = 52;
const CHECK_X = 130;
const CHECK_MARK_X = 80;
const FOOTER_BASELINE = 592;

// Helvetica/Arial Bold advance widths (per 1000 units) for wrapping.
const CHAR_WIDTHS = {
  " ": 278, "!": 333, '"': 474, "#": 556, $: 556, "%": 889, "&": 722, "'": 238,
  "(": 333, ")": 333, "*": 389, "+": 584, ",": 278, "-": 333, ".": 278, "/": 278,
  ":": 333, ";": 333, "<": 584, "=": 584, ">": 584, "?": 611, "@": 975,
  A: 722, B: 722, C: 722, D: 722, E: 667, F: 611, G: 778, H: 722, I: 278, J: 556,
  K: 722, L: 611, M: 833, N: 722, O: 778, P: 667, Q: 778, R: 722, S: 667, T: 611,
  U: 722, V: 667, W: 944, X: 667, Y: 667, Z: 611,
  a: 556, b: 611, c: 556, d: 611, e: 556, f: 333, g: 611, h: 611, i: 278, j: 278,
  k: 556, l: 278, m: 889, n: 611, o: 611, p: 611, q: 611, r: 389, s: 556, t: 333,
  u: 611, v: 556, w: 778, x: 556, y: 556, z: 500,
};

const ACRONYMS = {
  pdrn: "PDRN",
  diy: "DIY",
  spf: "SPF",
  uv: "UV",
  am: "AM",
  pm: "PM",
  aha: "AHA",
  bha: "BHA",
};

function escapeXml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function textWidth(text, size) {
  let units = 0;
  for (const ch of text) units += CHAR_WIDTHS[ch] ?? 600;
  return (units * size) / 1000;
}

/** Split into words, keeping parenthetical phrases as one unbreakable token. */
function tokenize(text) {
  const tokens = [];
  let current = "";
  let depth = 0;
  for (const ch of text) {
    if (ch === "(") depth++;
    if (ch === ")" && depth > 0) depth--;
    if (ch === " " && depth === 0) {
      if (current) tokens.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  if (current) tokens.push(current);
  return tokens;
}

function wrapText(text, size, maxWidth) {
  const lines = [];
  let current = "";
  for (const token of tokenize(text)) {
    const candidate = current ? `${current} ${token}` : token;
    if (!current || textWidth(candidate, size) <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = token;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function titleCase(keyword) {
  return String(keyword)
    .trim()
    .split(/\s+/)
    .map((word) =>
      word
        .split("-")
        .map((part) => {
          const acronym = ACRONYMS[part.toLowerCase()];
          if (acronym) return acronym;
          if (!part) return part;
          return part.charAt(0).toUpperCase() + part.slice(1);
        })
        .join("-"),
    )
    .join(" ");
}

function pickCheckLines(data, content) {
  const keywords = Array.isArray(data.keywords) ? data.keywords : [];
  const lines = keywords.map(titleCase).filter(Boolean);
  if (lines.length < 3) {
    const steps = [...content.matchAll(/^###\s+(.+)$/gm)].map((m) =>
      m[1].trim().replace(/^\d+[.)]\s*/, ""),
    );
    for (const step of steps) {
      if (lines.length >= 3) break;
      lines.push(step);
    }
  }
  return lines.slice(0, 3);
}

function buildSvg(title, checkLines, palette) {
  let titleSize = TITLE_SIZE;
  let titleLines = wrapText(title, titleSize, TITLE_MAX_WIDTH);
  while (titleLines.length > TITLE_MAX_LINES && titleSize > 44) {
    titleSize -= 2;
    titleLines = wrapText(title, titleSize, TITLE_MAX_WIDTH);
  }
  const titleLineHeight = Math.round((TITLE_LINE_HEIGHT * titleSize) / TITLE_SIZE);
  const firstBaseline = TITLE_FIRST_BASELINE - (TITLE_SIZE - titleSize) * 0.5;

  const titleSvg = titleLines
    .map(
      (line, i) =>
        `<text x="70" y="${Math.round(firstBaseline + i * titleLineHeight)}" font-family="Arial, Helvetica, sans-serif" font-size="${titleSize}" font-weight="700" fill="${palette.ink}">${escapeXml(line)}</text>`,
    )
    .join("\n");

  const lastTitleBaseline = firstBaseline + (titleLines.length - 1) * titleLineHeight;
  const firstCheckBaseline = lastTitleBaseline + 57;
  const checkSvg = checkLines
    .map((line, i) => {
      const y = Math.round(firstCheckBaseline + i * CHECK_LINE_HEIGHT);
      return `<text x="${CHECK_MARK_X}" y="${y}" font-family="Arial, Helvetica, sans-serif" font-size="${CHECK_SIZE}" fill="${palette.ink}">&#10003;</text>
<text x="${CHECK_X}" y="${y}" font-family="Arial, Helvetica, sans-serif" font-size="${CHECK_SIZE}" fill="${palette.ink}">${escapeXml(line)}</text>`;
    })
    .join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${palette.from}"/>
    <stop offset="1" stop-color="${palette.to}"/>
  </linearGradient>
</defs>
<rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bg)"/>
<circle cx="1150" cy="80" r="200" fill="#ffffff"/>
<circle cx="80" cy="610" r="180" fill="#ffffff"/>
<rect x="70" y="60" width="360" height="55" rx="27.5" fill="${palette.ink}"/>
<text x="250" y="99" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="31" font-weight="700" fill="#ffffff" letter-spacing="1.5">THE SKIN CHART</text>
${titleSvg}
${checkSvg}
<text x="70" y="${FOOTER_BASELINE}" font-family="Arial, Helvetica, sans-serif" font-size="32" font-weight="700" fill="${palette.ink}">theskinchart.com</text>
</svg>`;
}

fs.mkdirSync(imagesDir, { recursive: true });

const files = fs
  .readdirSync(postsDir)
  .filter((file) => /\.mdx?$/.test(file))
  .sort();

const missing = [];
for (const file of files) {
  const raw = fs.readFileSync(path.join(postsDir, file), "utf8");
  const { data } = matter(raw);
  if (data.coverImage) continue;
  missing.push({ file, raw, data });
}

if (!missing.length) {
  console.log("All posts already have coverImage; nothing to generate.");
  process.exit(0);
}

let generated = 0;
for (let i = 0; i < missing.length; i++) {
  const { file, raw, data } = missing[i];
  const slug = file.replace(/\.mdx?$/, "");
  const title = String(data.title ?? "").trim();
  const { content } = matter(raw);
  const checkLines = pickCheckLines(data, content);
  if (!title || checkLines.length < 3) {
    console.error(`[${file}] Skipping: needs a title and 3 keywords or steps.`);
    continue;
  }

  const palette = PALETTES[i % PALETTES.length];
  const coverPath = `/images/${slug}.jpg`;
  const svg = buildSvg(title, checkLines, palette);
  await sharp(Buffer.from(svg))
    .resize(WIDTH, HEIGHT)
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(imagesDir, `${slug}.jpg`));

  const eol = raw.includes("\r\n") ? "\r\n" : "\n";
  const coverLine = `coverImage: "${coverPath}"${eol}`;
  const updated = /^chartImage:/m.test(raw)
    ? raw.replace(/^chartImage:/m, `${coverLine}chartImage:`)
    : raw.replace(/\r?\n---\r?\n/, `${eol}${coverLine}---${eol}`);
  fs.writeFileSync(path.join(postsDir, file), updated, "utf8");

  console.log(`cover ${slug}.jpg  (${palette.ink} on ${palette.from}→${palette.to})`);
  generated++;
}

console.log(`Generated ${generated} cover image(s).`);
