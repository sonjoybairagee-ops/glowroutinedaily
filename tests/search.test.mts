import test from "node:test";
import assert from "node:assert/strict";
import { searchPosts } from "../src/lib/search.ts";

const posts = [
  {
    slug: "dry-skin-treatment-at-home",
    title: "Dry Skin Treatment at Home (Daily Routine)",
    description: "A gentle daily routine for dry, flaky skin.",
    category: "skin-concerns",
    keywords: ["dry skin treatment", "flaky skin", "dry skin routine"],
  },
  {
    slug: "hyperpigmentation-routine-chart",
    title: "Hyperpigmentation Routine Chart",
    description: "Fade dark spots and uneven tone with sunscreen and gentle actives.",
    category: "skin-concerns",
    keywords: ["dark spots", "melasma", "uneven skin tone"],
  },
  {
    slug: "faster-hair-growth-routine",
    title: "Faster Hair Growth Routine (Scalp-First Method)",
    description: "A weekly scalp routine for thinning hair.",
    category: "hair-care",
    keywords: ["hair growth", "thinning hair", "scalp care"],
  },
  {
    slug: "glass-skin-routine",
    title: "Glass Skin Routine: Step-by-Step Chart",
    description: "Layered hydration for a dewy finish.",
    category: "korean-skincare",
    keywords: ["glass skin", "korean skincare", "hydrating toner"],
  },
];

test("finds a post by the exact concern a user types", () => {
  const results = searchPosts(posts, "dry skin treatment");
  assert.equal(results[0]?.slug, "dry-skin-treatment-at-home");
});

test("matches hyphenated and multi-word queries", () => {
  assert.equal(searchPosts(posts, "dry-skin")[0]?.slug, "dry-skin-treatment-at-home");
  assert.equal(searchPosts(posts, "  DRY   SKIN  ")[0]?.slug, "dry-skin-treatment-at-home");
});

test("maps common synonyms such as dark spots to hyperpigmentation", () => {
  const results = searchPosts(posts, "dark spots");
  assert.ok(results.some((post) => post.slug === "hyperpigmentation-routine-chart"));
});

test("maps hair fall to thinning hair posts", () => {
  const results = searchPosts(posts, "hair fall");
  assert.ok(results.some((post) => post.slug === "faster-hair-growth-routine"));
});

test("returns the original list for an empty query", () => {
  assert.deepEqual(
    searchPosts(posts, "").map((post) => post.slug),
    posts.map((post) => post.slug),
  );
});

test("returns no results when nothing matches", () => {
  assert.deepEqual(searchPosts(posts, "sunscreen for marathon runners"), []);
});
