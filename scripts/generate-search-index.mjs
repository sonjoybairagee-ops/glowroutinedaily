import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const postsDir = path.join(process.cwd(), "content", "posts");
const outPath = path.join(process.cwd(), "public", "search-index.json");

if (!fs.existsSync(postsDir)) {
  fs.writeFileSync(outPath, "[]", "utf8");
  process.exit(0);
}

const items = fs
  .readdirSync(postsDir)
  .filter((f) => /\.mdx?$/.test(f))
  .map((fileName) => {
    const slug = fileName.replace(/\.mdx?$/, "");
    const raw = fs.readFileSync(path.join(postsDir, fileName), "utf8");
    const { data } = matter(raw);
    const date =
      data.date instanceof Date
        ? data.date.toISOString().slice(0, 10)
        : String(data.date ?? "");

    return {
      slug,
      title: String(data.title ?? slug),
      description: String(data.description ?? ""),
      date,
      category: String(data.category ?? "skincare-routine"),
      keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : [],
      coverImage: data.coverImage ? String(data.coverImage) : undefined,
      chartImage: data.chartImage ? String(data.chartImage) : undefined,
    };
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1));

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(items), "utf8");
console.log(`Search index: ${items.length} posts written to public/search-index.json.`);
