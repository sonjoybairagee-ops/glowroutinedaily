import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const VALID_CATEGORIES = new Set([
  "skincare-routine",
  "korean-skincare",
  "skin-concerns",
  "hair-care",
  "body-care-glow-up",
  "makeup-beauty",
]);

// Soft limits for search snippets. Descriptions over MAX_DESCRIPTION are an
// error (Google truncates them); titles over MAX_TITLE_RAW are warnings because
// the layout appends " | The Skin Chart".
const MAX_DESCRIPTION = 160;
const MIN_DESCRIPTION = 120;
const MAX_TITLE_RAW = 60;

const postsDir = path.join(process.cwd(), "content", "posts");
const publicDir = path.join(process.cwd(), "public");

if (!fs.existsSync(postsDir)) {
  console.log("No content/posts directory found.");
  process.exit(0);
}

const files = fs.readdirSync(postsDir).filter((f) => /\.mdx?$/.test(f));
let errors = 0;
let warnings = 0;

function normalize(text) {
  return String(text)
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\s+/g, " ")
    .replace(/[.!?]+$/, "")
    .trim();
}

const titles = new Map();
const descriptions = new Map();

function checkDuplicate(label, map, value, file) {
  const key = normalize(value);
  if (!key) return;
  if (map.has(key)) {
    console.error(
      `[${file}] Duplicate ${label} (same as ${map.get(key)}): "${value}"`
    );
    errors++;
  } else {
    map.set(key, file);
  }
}

for (const file of files) {
  const raw = fs.readFileSync(path.join(postsDir, file), "utf8");
  const { data } = matter(raw);

  for (const field of ["title", "description", "date", "category"]) {
    if (!data[field]) {
      console.error(`[${file}] Missing required frontmatter field: ${field}`);
      errors++;
    }
  }

  if (data.category && !VALID_CATEGORIES.has(String(data.category))) {
    console.error(
      `[${file}] Invalid category "${data.category}". Expected one of: ${[...VALID_CATEGORIES].join(", ")}`
    );
    errors++;
  }

  if (data.title) {
    const title = String(data.title).trim();
    checkDuplicate("title", titles, title, file);
    if (title.length > MAX_TITLE_RAW) {
      console.warn(
        `[${file}] Title is ${title.length} chars (over ${MAX_TITLE_RAW} raw; "${title} | The Skin Chart" is ${title.length + 17})`
      );
      warnings++;
    }
  }

  if (data.description) {
    const description = String(data.description).trim();
    checkDuplicate("description", descriptions, description, file);
    if (description.length > MAX_DESCRIPTION) {
      console.error(
        `[${file}] Description is ${description.length} chars (max ${MAX_DESCRIPTION})`
      );
      errors++;
    } else if (description.length < MIN_DESCRIPTION) {
      console.warn(
        `[${file}] Description is ${description.length} chars (under ${MIN_DESCRIPTION})`
      );
      warnings++;
    }
  }

  const date = data.date ? String(data.date).slice(0, 10) : "";
  if (date && Number.isNaN(Date.parse(`${date}T00:00:00Z`))) {
    console.error(`[${file}] Invalid date "${data.date}"`);
    errors++;
  }
  if (data.updated) {
    const updated = String(data.updated).slice(0, 10);
    if (Number.isNaN(Date.parse(`${updated}T00:00:00Z`))) {
      console.error(`[${file}] Invalid updated date "${data.updated}"`);
      errors++;
    } else if (date && updated < date) {
      console.error(
        `[${file}] updated "${updated}" is earlier than date "${date}"`
      );
      errors++;
    }
  }

  if (data.chartImage) {
    const rel = String(data.chartImage).replace(/^\//, "");
    if (!fs.existsSync(path.join(publicDir, rel))) {
      console.error(`[${file}] Missing chartImage file: public/${rel}`);
      errors++;
    }
  }

  if (data.coverImage) {
    const rel = String(data.coverImage).replace(/^\//, "");
    if (!fs.existsSync(path.join(publicDir, rel))) {
      console.error(`[${file}] Missing coverImage file: public/${rel}`);
      errors++;
    }
  }
}

if (errors > 0) {
  console.error(
    `\nContent validation failed with ${errors} error(s) and ${warnings} warning(s).`
  );
  process.exit(1);
}

console.log(
  `Validated ${files.length} post(s) with 0 errors` +
    (warnings ? ` (${warnings} warning(s)).` : ".")
);
