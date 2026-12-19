import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import type { FaqItem, PostMeta } from "@/lib/format";

export { formatDate, type FaqItem, type PostMeta } from "@/lib/format";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export interface Post extends PostMeta {
  content: string;
}

function parsePost(fileName: string): Post {
  const slug = fileName.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(POSTS_DIR, fileName), "utf8");
  const { data, content } = matter(raw);

  const date =
    data.date instanceof Date
      ? data.date.toISOString().slice(0, 10)
      : String(data.date ?? "");

  const updated =
    data.updated instanceof Date
      ? data.updated.toISOString().slice(0, 10)
      : data.updated
        ? String(data.updated)
        : undefined;

  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    date,
    updated,
    category: String(data.category ?? "skincare-routine"),
    keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : [],
    chartImage: data.chartImage ? String(data.chartImage) : undefined,
    coverImage: data.coverImage ? String(data.coverImage) : undefined,
    pinterestDescription: data.pinterestDescription
      ? String(data.pinterestDescription)
      : undefined,
    faq: Array.isArray(data.faq)
      ? data.faq.map((item: { question: unknown; answer: unknown }) => ({
          question: String(item.question),
          answer: String(item.answer),
        }))
      : undefined,
    content,
  };
}

/** All posts, newest first. Cached per request/build pass. */
export const getAllPosts = cache((): Post[] => {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(parsePost)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
});

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/** Extract h2/h3 headings from MDX source for the Table of Contents. */
export function extractHeadings(content: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const seen = new Map<string, number>();

  for (const line of content.split(/\r?\n/)) {
    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!match) continue;
    const level = match[1].length as 2 | 3;
    const text = match[2].replace(/[`*_~]/g, "").trim();
    const base = slugifyHeading(text);
    if (!base) continue;
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count}`;
    headings.push({ id, text, level });
  }

  return headings;
}

/** Estimated reading time in minutes (minimum 1 min). */
export function getReadingTime(content: string): number {
  const words = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function getPostsByCategory(category: string): Post[] {
  return getAllPosts().filter((p) => p.category === category);
}

/** Up to `count` other posts, same category first — for internal linking. */
export function getRelatedPosts(post: Post, count = 3): Post[] {
  const others = getAllPosts().filter((p) => p.slug !== post.slug);
  const sameCategory = others.filter((p) => p.category === post.category);
  const rest = others.filter((p) => p.category !== post.category);
  return [...sameCategory, ...rest].slice(0, count);
}

/**
 * Previous (older) and next (newer) routine in publication order.
 * Posts are sorted newest first, so index + 1 is older and index - 1 is newer.
 */
export function getAdjacentPosts(post: Post): {
  previous?: Post;
  next?: Post;
} {
  const posts = getAllPosts();
  const index = posts.findIndex((p) => p.slug === post.slug);
  if (index === -1) return {};
  return {
    previous: index < posts.length - 1 ? posts[index + 1] : undefined,
    next: index > 0 ? posts[index - 1] : undefined,
  };
}
