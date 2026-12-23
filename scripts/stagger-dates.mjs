/**
 * DEPRECATED — date backdating is disabled.
 *
 * This script used to rewrite every post's `date` to evenly spaced dates
 * across the season so the archive looked like a steady publishing cadence.
 * That misrepresents when content was actually published, and search engines
 * are explicitly told not to trust or reward manipulated date markup.
 *
 * Policy (see README → "Dates and updates"):
 *   - `date` is the day a post is first published. Never rewrite it.
 *   - `updated` is set only when a post's content, chart or facts meaningfully
 *     change. It drives `dateModified` in Article JSON-LD and `lastmod` in
 *     sitemap.xml.
 *   - New posts are dated the day they go live.
 *
 * This file is kept as a no-op stub so running `npm run content:dates` can
 * never alter post dates again. Delete it whenever you like.
 */
console.error(
  "content:dates is disabled: post dates must reflect when content was really published or updated.\n" +
    "Edit the `date` / `updated` frontmatter of a post by hand if it is wrong."
);
process.exitCode = 1;
