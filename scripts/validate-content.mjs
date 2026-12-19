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

const postsDir = path.join(process.cwd(), "content", "posts");
const publicDir = path.join(process.cwd(), "public");

if (!fs.existsSync(postsDir)) {
  console.log("No content/posts directory found.");
  process.exit(0);
}

const files = fs.readdirSync(postsDir).filter((f) => /\.mdx?$/.test(f));
let errors = 0;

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
  console.error(`\nContent validation failed with ${errors} error(s).`);
  process.exit(1);
}

console.log(`Validated ${files.length} post(s) with 0 errors.`);
