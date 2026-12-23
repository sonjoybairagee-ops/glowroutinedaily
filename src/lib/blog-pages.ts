import type { PostMeta } from "@/lib/format";

/** Posts server-rendered per page on the /blog archive. */
export const BLOG_PAGE_SIZE = 24;

export type PostListItem = Omit<PostMeta, "content">;

/** Total number of /blog pages for a given number of posts (always at least 1). */
export function getBlogTotalPages(postCount: number): number {
  return Math.max(1, Math.ceil(postCount / BLOG_PAGE_SIZE));
}

/** Path for a 1-based /blog page. Page 1 is the canonical /blog URL. */
export function blogPagePath(page: number): string {
  return page <= 1 ? "/blog" : `/blog/page/${page}`;
}

/** Slice of posts for a 1-based page, plus the 0-based index of the first post. */
export function getBlogPagePosts<T>(
  posts: T[],
  page: number,
): { posts: T[]; startIndex: number } {
  const startIndex = (page - 1) * BLOG_PAGE_SIZE;
  return {
    posts: posts.slice(startIndex, startIndex + BLOG_PAGE_SIZE),
    startIndex,
  };
}
