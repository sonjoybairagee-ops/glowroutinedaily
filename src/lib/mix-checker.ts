/**
 * Data for the "Can I Mix These?" ingredient compatibility checker.
 *
 * Guidance is deliberately conservative and beginner-friendly: when two
 * strong actives could irritate if layered, we suggest separating them
 * (AM/PM or alternate nights) even if experienced users sometimes combine
 * them. This is general information, not medical advice.
 */

export type Verdict = "safe" | "separate" | "alternate";

export interface Ingredient {
  id: string;
  name: string;
  /** One-line "what it does" shown under the picker. */
  blurb: string;
  /** When it is usually used. */
  when: string;
  /** Related routine post on this site. */
  post: { slug: string; title: string };
}

export const INGREDIENTS: Ingredient[] = [
  {
    id: "retinol",
    name: "Retinol",
    blurb: "Vitamin A — smooths texture, fine lines and breakouts over time.",
    when: "Night only",
    post: { slug: "skincare-routine-order", title: "Skincare Routine Order: The Correct Steps" },
  },
  {
    id: "vitamin-c",
    name: "Vitamin C",
    blurb: "Antioxidant — brightens and helps fade dark spots.",
    when: "Morning (or night)",
    post: { slug: "how-to-fade-dark-spots", title: "How to Fade Dark Spots (Gentle Routine)" },
  },
  {
    id: "niacinamide",
    name: "Niacinamide",
    blurb: "Vitamin B3 — calms redness, balances oil, supports the barrier.",
    when: "Morning and/or night",
    post: { slug: "skincare-routine-for-oily-skin", title: "Skincare Routine for Oily Skin" },
  },
  {
    id: "salicylic-acid",
    name: "Salicylic Acid (BHA)",
    blurb: "Oil-soluble exfoliant — unclogs pores, great for blackheads.",
    when: "Night, 2–3× a week to start",
    post: { slug: "skincare-routine-for-acne-prone-skin", title: "Skincare Routine for Acne-Prone Skin" },
  },
  {
    id: "glycolic-acid",
    name: "Glycolic Acid (AHA)",
    blurb: "Surface exfoliant — smooths roughness and dullness.",
    when: "Night, 1–3× a week to start",
    post: { slug: "glass-skin-routine", title: "Glass Skin Routine: Step-by-Step Chart" },
  },
  {
    id: "benzoyl-peroxide",
    name: "Benzoyl Peroxide",
    blurb: "Kills acne bacteria — a classic spot/area treatment.",
    when: "Morning or night (can bleach fabric)",
    post: { slug: "skincare-routine-for-acne-prone-skin", title: "Skincare Routine for Acne-Prone Skin" },
  },
  {
    id: "hyaluronic-acid",
    name: "Hyaluronic Acid",
    blurb: "Humectant — pulls water into skin for a plumper feel.",
    when: "Morning and/or night, on damp skin",
    post: { slug: "how-to-repair-damaged-skin-barrier", title: "How to Repair a Damaged Skin Barrier" },
  },
  {
    id: "azelaic-acid",
    name: "Azelaic Acid",
    blurb: "Gentle multitasker — dark spots, redness and mild breakouts.",
    when: "Morning and/or night",
    post: { slug: "how-to-fade-dark-spots", title: "How to Fade Dark Spots (Gentle Routine)" },
  },
  {
    id: "peptides",
    name: "Peptides",
    blurb: "Signal ingredients that support firmer-feeling skin.",
    when: "Morning and/or night",
    post: { slug: "night-routine-for-glowing-skin", title: "Night Routine for Glowing Skin" },
  },
  {
    id: "ceramides",
    name: "Ceramides",
    blurb: "Barrier lipids — the mortar between your skin cells.",
    when: "Morning and/or night (in moisturizer)",
    post: { slug: "how-to-repair-damaged-skin-barrier", title: "How to Repair a Damaged Skin Barrier" },
  },
  {
    id: "sunscreen",
    name: "Sunscreen (SPF)",
    blurb: "UV protection — the step that protects every other step.",
    when: "Every morning, last step",
    post: { slug: "skincare-routine-order", title: "Skincare Routine Order: The Correct Steps" },
  },
  {
    id: "vitamin-e",
    name: "Vitamin E",
    blurb: "Nourishing antioxidant, often paired with vitamin C.",
    when: "Morning and/or night",
    post: { slug: "night-routine-for-glowing-skin", title: "Night Routine for Glowing Skin" },
  },
];

export function ingredientById(id: string): Ingredient | undefined {
  return INGREDIENTS.find((i) => i.id === id);
}

interface PairRule {
  verdict: Verdict;
  note: string;
}

/**
 * Only pairs that need a specific answer are listed. Any pair not listed
 * here is a gentle/hydrating combination that is safe to layer
 * (see checkMix). Keys are the two ingredient ids sorted alphabetically,
 * joined with "+".
 */
const PAIR_RULES: Record<string, PairRule> = {
  "retinol+vitamin-c": {
    verdict: "separate",
    note: "Both are powerful and layering them often means stinging and peeling, especially for beginners. Use vitamin C in the morning (it also boosts your sunscreen) and retinol at night — you get both benefits with far less irritation.",
  },
  "niacinamide+retinol": {
    verdict: "safe",
    note: "A beginner-friendly pairing: niacinamide helps calm the dryness and redness retinol can cause. Apply niacinamide first, then retinol, then moisturizer — or use a moisturizer that already contains niacinamide.",
  },
  "retinol+salicylic-acid": {
    verdict: "alternate",
    note: "Retinol plus a BHA exfoliant in the same routine is a common recipe for peeling and a damaged barrier. Alternate nights: retinol one night, salicylic acid another, with plain moisturizer nights in between if skin feels tight.",
  },
  "glycolic-acid+retinol": {
    verdict: "alternate",
    note: "An AHA and retinol together over-exfoliate most skin types. Alternate nights instead, and keep total exfoliation to a few nights a week while your skin adjusts.",
  },
  "benzoyl-peroxide+retinol": {
    verdict: "separate",
    note: "Benzoyl peroxide can deactivate some retinoids and the pair is very drying layered together. Use benzoyl peroxide in the morning (a wash-off cleanser is gentlest) and retinol at night.",
  },
  "azelaic-acid+retinol": {
    verdict: "alternate",
    note: "Experienced users sometimes combine these, but for most people layering them causes itching and dryness at first. Alternate nights until both feel completely comfortable on their own.",
  },
  "retinol+sunscreen": {
    verdict: "separate",
    note: "Retinol is a night-only step (sunlight breaks it down) and sunscreen is a morning step — they never go in the same routine. Retinol also makes skin more sun-sensitive, so morning SPF is non-negotiable.",
  },
  "niacinamide+vitamin-c": {
    verdict: "safe",
    note: "The old warning about this pair came from very old, unstable formulas. With modern products they layer fine for most people and work well together on dark spots. If you ever notice flushing, separate them AM/PM — no harm done.",
  },
  "salicylic-acid+vitamin-c": {
    verdict: "separate",
    note: "Layering an acid exfoliant with vitamin C frequently stings and can reduce how well each works. Vitamin C in the morning, salicylic acid at night is the easy split.",
  },
  "glycolic-acid+vitamin-c": {
    verdict: "separate",
    note: "Two acidic, active steps in one routine is a lot for most skin. Keep vitamin C for the morning and glycolic acid for a few nights a week.",
  },
  "benzoyl-peroxide+vitamin-c": {
    verdict: "separate",
    note: "Benzoyl peroxide is an oxidizer and can break down vitamin C before it does its job. Use them at opposite ends of the day.",
  },
  "sunscreen+vitamin-c": {
    verdict: "safe",
    note: "One of the best morning pairings there is: vitamin C under sunscreen adds antioxidant protection during the day. Apply vitamin C, moisturizer if you use it, then SPF last.",
  },
  "vitamin-c+vitamin-e": {
    verdict: "safe",
    note: "A classic antioxidant duo — vitamin E helps stabilize vitamin C and adds nourishment. Many serums already combine them.",
  },
  "glycolic-acid+salicylic-acid": {
    verdict: "alternate",
    note: "AHA + BHA in one routine usually means over-exfoliation: tightness, flaking, breakouts. Pick one exfoliant per night and alternate, or simply choose the one that matches your main concern.",
  },
  "benzoyl-peroxide+salicylic-acid": {
    verdict: "alternate",
    note: "Both target acne, but layered together they are very drying and can irritate. Alternate them (or use a benzoyl peroxide wash in the morning and salicylic acid at night a few times a week).",
  },
  "azelaic-acid+salicylic-acid": {
    verdict: "separate",
    note: "This pair can work, but layering often itches while skin adjusts. Use azelaic acid in the morning and salicylic acid at night, and only combine later if both feel easy alone.",
  },
  "benzoyl-peroxide+glycolic-acid": {
    verdict: "alternate",
    note: "An exfoliating acid plus benzoyl peroxide in one routine is harsh for most skin. Alternate nights, and moisturize generously.",
  },
  "azelaic-acid+glycolic-acid": {
    verdict: "separate",
    note: "Keep it simple: azelaic acid in the morning, glycolic acid a few nights a week. Layering two acids adds irritation without adding much benefit.",
  },
  "glycolic-acid+sunscreen": {
    verdict: "safe",
    note: "Not only safe — essential. AHAs make skin more sensitive to the sun, so the morning after (and every morning) sunscreen matters even more. Glycolic acid itself is best used at night.",
  },
  "salicylic-acid+sunscreen": {
    verdict: "safe",
    note: "Safe, and sunscreen is especially important while using any exfoliant. If you use salicylic acid in the morning, SPF goes on last; many people prefer BHA at night and SPF in the morning.",
  },
  "benzoyl-peroxide+sunscreen": {
    verdict: "safe",
    note: "Safe together in a morning routine — benzoyl peroxide first (or as a wash-off cleanser), moisturizer, then SPF last. Just remember benzoyl peroxide can bleach towels and pillowcases.",
  },
  "azelaic-acid+benzoyl-peroxide": {
    verdict: "safe",
    note: "A commonly used acne pairing. It can be drying, so moisturize well and start once a day. If irritation shows up, split them AM/PM.",
  },
};

export interface MixResult {
  verdict: Verdict;
  headline: string;
  note: string;
  /** Suggested routine post to read next. */
  post: { slug: string; title: string };
}

const HEADLINES: Record<Verdict, string> = {
  safe: "✅ Safe together",
  separate: "⏰ Use AM / PM separately",
  alternate: "⚠️ Alternate nights — avoid layering",
};

export function checkMix(aId: string, bId: string): MixResult | null {
  const a = ingredientById(aId);
  const b = ingredientById(bId);
  if (!a || !b || a.id === b.id) return null;

  const key = [a.id, b.id].sort().join("+");
  const rule = PAIR_RULES[key];

  if (rule) {
    return {
      verdict: rule.verdict,
      headline: HEADLINES[rule.verdict],
      note: rule.note,
      post: a.post,
    };
  }

  // Everything not listed above is a gentle, hydrating or barrier-supporting
  // combination (hyaluronic acid, ceramides, peptides, niacinamide, vitamin E…)
  // that layers comfortably for most people.
  return {
    verdict: "safe",
    headline: HEADLINES.safe,
    note: `${a.name} and ${b.name} layer comfortably for most people — neither one cancels the other out. Apply the thinner, watery product first and the creamier one after, and introduce any new product one at a time so you can spot what your skin loves.`,
    post: a.post,
  };
}

/** Popular combinations shown as static, indexable content on the page. */
export const POPULAR_COMBOS: { a: string; b: string }[] = [
  { a: "retinol", b: "vitamin-c" },
  { a: "niacinamide", b: "vitamin-c" },
  { a: "retinol", b: "niacinamide" },
  { a: "salicylic-acid", b: "niacinamide" },
  { a: "retinol", b: "salicylic-acid" },
  { a: "vitamin-c", b: "sunscreen" },
  { a: "benzoyl-peroxide", b: "retinol" },
  { a: "hyaluronic-acid", b: "retinol" },
  { a: "azelaic-acid", b: "niacinamide" },
  { a: "glycolic-acid", b: "vitamin-c" },
];
