/**
 * Re-layout the single-column chart SVGs.
 *
 * The original charts were exported with a fixed template: one truncated
 * title line and steps pinned 105px apart from y=330. Posts with only 3–5
 * steps ended up with a large empty gap above the footer, and long titles
 * (and a few long steps) were cut off with an ellipsis.
 *
 * This script keeps the exact same visual language (kicker, serif title,
 * numbered rose circles, green footer, brand line) but:
 *   - uses the full post title, wrapped over at most two balanced lines
 *   - restores full step text from the post's own headings where truncated
 *   - distributes the steps evenly between the header and the footer
 *
 * Two-column charts (Morning/Night) are left untouched.
 *
 * Charts from newer content batches arrive in a simpler single-column
 * template (steps at x=170, plain "theskinchart.com" footer) or as compact
 * 800x1000 cards (numbered rows at x=65, no kicker). Those get the same
 * branded layout so every chart matches; compact cards take their kicker
 * from the post's category.
 *
 * Run: node scripts/relayout-charts.mjs
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import sharp from "sharp";

const postsDir = path.join(process.cwd(), "content", "posts");
const chartsDir = path.join(process.cwd(), "public", "charts");

const CATEGORY_KICKERS = {
  "skincare-routine": "SKINCARE ROUTINE",
  "korean-skincare": "KOREAN SKINCARE",
  "skin-concerns": "SKIN CONCERNS",
  "hair-care": "HAIR CARE",
  "body-care-glow-up": "BODY CARE & GLOW-UP",
  "makeup-beauty": "MAKEUP & BEAUTY",
};

const postByChart = new Map();
for (const file of fs.readdirSync(postsDir).filter((f) => /\.mdx?$/.test(f))) {
  const { data, content } = matter(fs.readFileSync(path.join(postsDir, file), "utf8"));
  if (!data.chartImage) continue;
  postByChart.set(path.basename(String(data.chartImage)), {
    title: String(data.title ?? "").trim(),
    category: String(data.category ?? ""),
    headings: [...content.matchAll(/^###\s+(.+)$/gm)].map((m) =>
      m[1].trim().replace(/^\d+[.)]\s*/, ""),
    ),
  });
}

function escapeXml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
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

/** Rough Arial text width in px at a given font size. */
function bodyWidth(text, size) {
  let width = 0;
  for (const ch of text) {
    if (/[iljtrf.,:;' ]/.test(ch)) width += size * 0.3;
    else if (/[mwMW]/.test(ch)) width += size * 0.82;
    else if (/[A-Z]/.test(ch)) width += size * 0.62;
    else width += size * 0.5;
  }
  return width;
}

/** Split a title into one or two balanced lines that fit `maxWidth`. */
function wrapTitle(title, size, maxWidth) {
  if (titleWidth(title, size) <= maxWidth) return [title];

  const words = title.split(/\s+/).filter(Boolean);
  let best = null;

  for (let i = 1; i < words.length; i++) {
    const first = words.slice(0, i).join(" ");
    const second = words.slice(i).join(" ");
    const w1 = titleWidth(first, size);
    const w2 = titleWidth(second, size);
    if (w1 > maxWidth || w2 > maxWidth) continue;
    const score = Math.max(w1, w2);
    if (!best || score < best.score) best = { lines: [first, second], score };
  }

  return best ? best.lines : null;
}

/** Greedy word-wrap for a step label (max two lines). */
function wrapStep(text, size, maxWidth) {
  if (bodyWidth(text, size) <= maxWidth) return [text];

  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (current && bodyWidth(next, size) > maxWidth) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);

  return lines.length > 2 ? [lines[0], lines.slice(1).join(" ")] : lines;
}

function restoreFullStep(step, headings) {
  if (!/…$/.test(step)) return step;
  const prefix = step.replace(/…$/, "").trim().toLowerCase();
  const match = headings.find((heading) => {
    const h = heading.toLowerCase();
    return h.startsWith(prefix) || prefix.startsWith(h);
  });
  return match ?? step;
}

const maxTitleWidth = 720;
const titleSizes = [48, 44, 40, 36];
const stepFontSize = 36;
const stepLineHeight = 48;
const maxStepWidth = 760;

let changed = 0;

for (const file of fs.readdirSync(chartsDir).filter((f) => f.endsWith(".svg"))) {
  const filePath = path.join(chartsDir, file);
  const svg = fs.readFileSync(filePath, "utf8");

  // Already branded, or a two-column Morning/Night chart — nothing to do.
  if (svg.includes("Gentle · Simple · Consistent")) continue;

  const post = postByChart.get(file);
  let kicker = (svg.match(/letter-spacing="6"[^>]*>([^<]+)</) || [])[1];
  let rawSteps;

  if (kicker) {
    // Newer batches use x=170 for step labels; skip anything else (e.g. the
    // two-column Morning/Night template). Step font size varies by batch
    // (33–36px), so accept any size in that range.
    rawSteps = [
      ...svg.matchAll(/<text x="170"[^>]*font-size="3[0-9]"[^>]*>([^<]*)<\/text>/g),
    ].map((m) => m[1]);
  } else {
    // Search batches arrive as compact 800x1000 cards: title at x=40 and
    // numbered step rows at x=65, with no kicker or footer. Rebuild them in
    // the branded 1000x1500 template using the post's category as kicker.
    const compactTitle = (
      svg.match(/<text x="40" y="70"[^>]*>([^<]+)<\/text>/) || []
    )[1];
    if (!compactTitle) continue;
    rawSteps = [
      ...svg.matchAll(/<text x="65"[^>]*>([^<]*)<\/text>/g),
    ].map((m) => m[1].replace(/^\d+[.)]\s*/, ""));
    kicker = escapeXml(CATEGORY_KICKERS[post?.category] ?? "SKINCARE ROUTINE");
  }
  if (!rawSteps.length) continue;

  // Full post title without the trailing "(Chart)" style suffix.
  const title = (post?.title ?? "")
    .replace(/\s*\([^)]*\)\s*$/, "")
    .replace(/…+$/, "")
    .trim();
  if (!title) continue;

  let titleLines = null;
  let titleSize = titleSizes[0];
  for (const size of titleSizes) {
    const lines = wrapTitle(title, size, maxTitleWidth);
    if (lines) {
      titleLines = lines;
      titleSize = size;
      break;
    }
  }
  if (!titleLines) {
    titleLines = [title];
    titleSize = titleSizes[titleSizes.length - 1];
  }

  const steps = rawSteps.map((step) => restoreFullStep(step, post?.headings ?? []));
  const stepLines = steps.map((step) =>
    wrapStep(step, stepFontSize, maxStepWidth),
  );

  const lineHeight = Math.round(titleSize * 1.18);
  const titleBaselines =
    titleLines.length === 2 ? [168, 168 + lineHeight] : [180];
  const dividerY = titleBaselines[titleBaselines.length - 1] + 46;
  const stepsTop = dividerY + 63;
  const stepsBottom = 1072;

  const rowHeights = stepLines.map((lines) => lines.length * stepLineHeight);
  const totalHeight = rowHeights.reduce((a, b) => a + b, 0);
  const rawGap =
    stepLines.length > 1
      ? (stepsBottom - stepsTop - totalHeight) / (stepLines.length - 1)
      : 0;
  const gap = Math.min(Math.max(rawGap, 18), 240);
  const blockHeight = totalHeight + gap * Math.max(stepLines.length - 1, 0);
  let rowTop = stepsTop + Math.max((stepsBottom - stepsTop - blockHeight) / 2, 0);

  const stepMarkup = stepLines
    .map((lines, index) => {
      const rowHeight = rowHeights[index];
      const centerY = Math.round(rowTop + rowHeight / 2 - 2);
      const markup = [
        `<circle cx="120" cy="${centerY}" r="32" fill="#e8b4b8"/>`,
        `<text x="120" y="${centerY + 12}" text-anchor="middle" font-family="Arial,sans-serif" font-size="32" font-weight="bold" fill="#3e3436">${index + 1}</text>`,
        ...lines.map(
          (line, lineIndex) =>
            `<text x="180" y="${Math.round(rowTop + 37 + lineIndex * stepLineHeight)}" font-family="Arial,sans-serif" font-size="${stepFontSize}" fill="#3e3436">${line}</text>`,
        ),
      ].join("\n");
      rowTop += rowHeight + gap;
      return markup;
    })
    .join("\n");

  const titleMarkup = titleLines
    .map(
      (line, index) =>
        `<text x="500" y="${titleBaselines[index]}" text-anchor="middle" font-family="Georgia,serif" font-size="${titleSize}" font-weight="bold" fill="#3e3436">${escapeXml(line)}</text>`,
    )
    .join("\n");

  const output = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500" viewBox="0 0 1000 1500">`,
    `<rect width="1000" height="1500" fill="#fbf6f0"/>`,
    `<rect x="30" y="30" width="940" height="1440" rx="40" fill="#ffffff" stroke="#e8b4b8" stroke-width="4"/>`,
    `<text x="500" y="105" text-anchor="middle" font-family="Arial,sans-serif" font-size="28" letter-spacing="6" fill="#c06572">${kicker}</text>`,
    titleMarkup,
    `<line x1="180" y1="${dividerY}" x2="820" y2="${dividerY}" stroke="#e8b4b8" stroke-width="2"/>`,
    stepMarkup,
    `<rect x="80" y="1140" width="840" height="160" rx="28" fill="#fbf6f0" stroke="#9caf88" stroke-width="2"/>`,
    `<text x="500" y="1205" text-anchor="middle" font-family="Georgia,serif" font-size="32" font-weight="bold" fill="#5f7a4e">Gentle · Simple · Consistent</text>`,
    `<text x="500" y="1258" text-anchor="middle" font-family="Arial,sans-serif" font-size="28" fill="#3e3436">Save this chart and follow at your own pace</text>`,
    `<text x="500" y="1420" text-anchor="middle" font-family="Georgia,serif" font-size="36" fill="#c06572">🌸 The Skin Chart</text>`,
    `</svg>`,
    "",
  ].join("\n");

  if (output !== svg) {
    fs.writeFileSync(filePath, output);
    await sharp(Buffer.from(output), { density: 144 })
      .resize(1000, 1500, { fit: "contain", background: "#fbf6f0" })
      .png({ compressionLevel: 9 })
      .toFile(path.join(chartsDir, file.replace(/\.svg$/, ".png")));
    changed++;
    console.log(
      `relayout ${file}  (${steps.length} steps, title ${titleSize}px / ${titleLines.length} line)`,
    );
  }
}

console.log(`Updated ${changed} chart(s).`);
