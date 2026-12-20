import type { PostMeta } from "@/lib/format";

export interface PopularSearch {
  label: string;
  query: string;
}

/** Shortcuts shown on the home page, /blog and in the header search panel. */
export const POPULAR_SEARCHES: PopularSearch[] = [
  { label: "Dry skin treatment", query: "dry skin treatment" },
  { label: "Acne", query: "acne" },
  { label: "Dark spots", query: "dark spots" },
  { label: "Glass skin", query: "glass skin" },
  { label: "Hair growth", query: "hair growth" },
  { label: "Beginner routine", query: "beginner routine" },
  { label: "Body care", query: "body care" },
  { label: "Makeup", query: "makeup" },
];

type SearchablePost = Pick<
  PostMeta,
  "slug" | "title" | "description" | "keywords" | "category"
>;

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "at",
  "be",
  "best",
  "can",
  "do",
  "for",
  "from",
  "how",
  "i",
  "in",
  "is",
  "it",
  "my",
  "of",
  "on",
  "or",
  "the",
  "to",
  "what",
  "with",
  "you",
  "your",
]);

/**
 * Words people type mapped to the words used in titles, keywords and
 * descriptions. This keeps searches like "hair fall" or "dark spots" useful
 * even when a post uses "thinning" or "hyperpigmentation".
 */
const SYNONYMS: Record<string, string[]> = {
  acne: ["acne", "breakout", "breakouts", "pimple", "pimples", "blemish", "blemishes", "congestion", "comedones"],
  barrier: ["barrier", "damaged", "repair", "recovery", "irritated"],
  beginner: ["beginner", "beginners", "simple", "start", "starting", "easy", "first"],
  body: ["body", "shower", "arms", "legs", "back", "chest", "elbows", "knees", "feet"],
  bright: ["bright", "brightening", "glow", "glowing", "radiance", "dull", "dullness", "even tone"],
  circle: ["circle", "circles", "under eye", "under-eye", "puffiness", "puffy", "bags"],
  dark: ["dark", "hyperpigmentation", "pigmentation", "melasma", "shadow", "shadows"],
  dandruff: ["dandruff", "flaky", "flakes", "itchy scalp"],
  dry: ["dry", "dryness", "dehydrated", "dehydration", "flaky", "flakiness", "moisture", "hydrate", "hydration"],
  fall: ["fall", "loss", "thinning", "shedding", "shed"],
  glass: ["glass", "glow", "glossy", "dewy", "reflective"],
  glow: ["glow", "glowing", "radiance", "bright", "brightening", "dull", "dullness"],
  growth: ["growth", "grow", "thinning", "loss", "density", "length"],
  hair: ["hair", "scalp", "strand", "strands", "frizz", "frizzy"],
  korean: ["korean", "kbeauty", "k beauty", "k-beauty"],
  makeup: ["makeup", "make up", "cosmetics", "beauty", "foundation", "concealer"],
  oily: ["oily", "oiliness", "sebum", "greasy", "shine", "shiny"],
  routine: ["routine", "routines", "steps", "order", "chart", "guide"],
  sensitive: ["sensitive", "irritated", "irritation", "redness", "reactive"],
  spot: ["spot", "spots", "hyperpigmentation", "pigmentation", "melasma", "freckle", "freckles", "sunspot", "sunspots"],
  treatment: ["treatment", "treat", "remedy", "fix", "help", "care"],
};

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[-_/]+/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function variantsFor(token: string): string[] {
  const variants = new Set<string>([token, ...(SYNONYMS[token] ?? [])]);
  if (token.endsWith("s") && token.length > 3) variants.add(token.slice(0, -1));
  else variants.add(`${token}s`);
  return [...variants];
}

function postHaystack(post: SearchablePost): string {
  return normalize(
    [
      post.title,
      post.description,
      post.category,
      post.slug.replace(/-/g, " "),
      ...post.keywords,
    ].join(" "),
  );
}

function queryTokens(query: string): string[] {
  return normalize(query)
    .split(" ")
    .filter((token) => token && !STOP_WORDS.has(token));
}

function scorePost(post: SearchablePost, tokens: string[], fullQuery: string): number {
  const title = normalize(post.title);
  const keywords = normalize(post.keywords.join(" "));
  const description = normalize(post.description);
  const slug = normalize(post.slug);
  const haystack = postHaystack(post);

  let score = 0;
  for (const token of tokens) {
    let tokenScore = 0;
    for (const variant of variantsFor(token)) {
      if (title.includes(variant)) tokenScore = Math.max(tokenScore, 8);
      if (keywords.includes(variant)) tokenScore = Math.max(tokenScore, 5);
      if (slug.includes(variant)) tokenScore = Math.max(tokenScore, 4);
      if (description.includes(variant)) tokenScore = Math.max(tokenScore, 2);
    }
    // A synonym may only exist in the combined haystack (for example the
    // category name), so still accept a hit there at a lower weight.
    if (!tokenScore && haystack.includes(token)) tokenScore = 1;
    if (!tokenScore) return 0;
    score += tokenScore;
  }

  if (fullQuery && title.includes(fullQuery)) score += 12;
  return score;
}

/**
 * Filter and rank posts for a free-text query. An empty query returns the
 * original list untouched (newest first).
 */
export function searchPosts<T extends SearchablePost>(posts: T[], query: string): T[] {
  const fullQuery = normalize(query);
  const tokens = queryTokens(query);
  if (!tokens.length) return posts;

  return posts
    .map((post, index) => ({ post, index, score: scorePost(post, tokens, fullQuery) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((entry) => entry.post);
}
