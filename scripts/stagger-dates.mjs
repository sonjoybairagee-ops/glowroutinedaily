/**
 * Stagger post publish dates across the season.
 *
 * Every post originally shipped with nearly the same December date, which
 * makes the sitemap look like a bulk dump and hides the publishing cadence.
 * This assigns evenly spaced dates from 2026-06-27 to 2026-12-19, keeping the
 * existing publish order (ties broken alphabetically), and stamps a real
 * `updated` date on the posts whose content/charts were revised last.
 *
 * New batches arrive dated today, so they sort last and become the newest
 * posts. The spacing adapts to the number of posts so the first and last
 * dates stay fixed as the archive grows.
 *
 * Run: node scripts/stagger-dates.mjs
 * (Safe to re-run — the same input always produces the same dates.)
 */
import fs from "node:fs";
import path from "node:path";

const postsDir = path.join(process.cwd(), "content", "posts");
const START = new Date("2026-06-27T00:00:00Z");
const END = new Date("2026-12-19T00:00:00Z");
const DAY_MS = 24 * 60 * 60 * 1000;

const UPDATED_ON = "2026-12-14";
const UPDATED_SLUGS = new Set([
  "glass-skin-routine",
  "sensitive-skin-routine",
  "shower-routine-for-glowing-skin",
  "winter-body-care-routine-for-dry-skin",
  "winter-skincare-routine-for-dry-skin",
]);

function isoDate(date) {
  return date.toISOString().slice(0, 10);
}

const files = fs
  .readdirSync(postsDir)
  .filter((file) => /\.mdx?$/.test(file))
  .map((file) => {
    const raw = fs.readFileSync(path.join(postsDir, file), "utf8");
    const current = /^date:\s*"?(\d{4}-\d{2}-\d{2})"?/m.exec(raw);
    return { file, date: current ? current[1] : "" };
  })
  .sort((a, b) => a.date.localeCompare(b.date) || a.file.localeCompare(b.file));

const spanDays = Math.round((END.getTime() - START.getTime()) / DAY_MS);
const stepDays = files.length > 1 ? spanDays / (files.length - 1) : 0;

files.forEach(({ file }, index) => {
  const slug = file.replace(/\.mdx?$/, "");
  const fullPath = path.join(postsDir, file);
  const raw = fs.readFileSync(fullPath, "utf8");

  const publishDate = new Date(START);
  publishDate.setUTCDate(START.getUTCDate() + Math.round(index * stepDays));
  const date = isoDate(publishDate);

  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw);
  if (!frontmatter) {
    console.warn(`skip ${file}: no frontmatter`);
    return;
  }

  let block = frontmatter[1];
  if (!/^date:/m.test(block)) {
    console.warn(`skip ${file}: no date field`);
    return;
  }
  block = block.replace(/^date:.*$/m, `date: "${date}"`);

  if (UPDATED_SLUGS.has(slug)) {
    if (/^updated:/m.test(block)) {
      block = block.replace(/^updated:.*$/m, `updated: "${UPDATED_ON}"`);
    } else {
      block = block.replace(
        /^(date: ".*")$/m,
        `$1\nupdated: "${UPDATED_ON}"`,
      );
    }
  }

  const next = raw.replace(frontmatter[1], block);
  if (next !== raw) {
    fs.writeFileSync(fullPath, next);
  }
  console.log(`${date}  ${slug}${UPDATED_SLUGS.has(slug) ? `  (updated ${UPDATED_ON})` : ""}`);
});
