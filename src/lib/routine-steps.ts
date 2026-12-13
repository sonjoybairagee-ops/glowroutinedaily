/**
 * Derives Morning / Night checklist steps for a post.
 *
 * 1. If the post's MDX contains a routine chart table with Morning and
 *    Night columns (most skincare posts do), the steps come straight from
 *    that table — so the checklist always matches the article.
 * 2. Otherwise (hair-care, body-care and checklist posts) sensible
 *    per-category defaults are used.
 */

export interface RoutineSteps {
  morning: string[];
  night: string[];
}

function cleanCell(cell: string): string {
  return cell
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") // markdown links → text
    .replace(/\*\*([^*]+)\*\*/g, "$1") // bold
    .replace(/\*([^*]+)\*/g, "$1") // italic
    .replace(/`/g, "")
    .trim();
}

function isEmptyStep(step: string): boolean {
  return step === "" || /^[—–-]+/.test(step) || /^\(?sleep/i.test(step.replace(/^—\s*/, ""));
}

/** Parse the first Markdown table that has both Morning and Night columns. */
export function stepsFromContent(content: string): RoutineSteps | null {
  const lines = content.split("\n");
  for (let i = 0; i < lines.length - 1; i++) {
    const header = lines[i];
    if (!header.trim().startsWith("|")) continue;
    if (!/morning/i.test(header) || !/night/i.test(header)) continue;

    const columns = header.split("|").map((c) => c.trim().toLowerCase());
    const morningCol = columns.findIndex((c) => c.includes("morning"));
    const nightCol = columns.findIndex((c) => c.includes("night"));
    if (morningCol < 0 || nightCol < 0) continue;

    const morning: string[] = [];
    const night: string[] = [];
    // Skip the header row and the |---|---| separator row.
    for (let j = i + 2; j < lines.length; j++) {
      const row = lines[j];
      if (!row.trim().startsWith("|")) break;
      const cells = row.split("|").map(cleanCell);
      const m = cells[morningCol] ?? "";
      const n = cells[nightCol] ?? "";
      if (!isEmptyStep(m)) morning.push(m);
      if (!isEmptyStep(n)) night.push(n);
    }

    if (morning.length >= 2 && night.length >= 2) return { morning, night };
  }
  return null;
}

const CATEGORY_DEFAULTS: Record<string, RoutineSteps> = {
  "skincare-routine": {
    morning: ["Gentle cleanser (or just water)", "Toner / essence", "Serum", "Moisturizer", "Sunscreen SPF 30+"],
    night: ["Cleanser", "Toner / essence", "Treatment serum", "Moisturizer"],
  },
  "korean-skincare": {
    morning: ["Water rinse or gentle cleanser", "Hydrating toner", "Essence or serum", "Moisturizer", "Sunscreen SPF 30+"],
    night: ["Oil cleanser (if makeup/sunscreen)", "Water-based gentle cleanser", "Hydrating toner", "Essence / serum", "Moisturizer"],
  },
  "skin-concerns": {
    morning: ["Gentle cleanser", "Treatment serum", "Moisturizer", "Sunscreen SPF 30+"],
    night: ["Gentle cleanser", "Treatment step", "Moisturizer"],
  },
  "hair-care": {
    morning: ["Brush / detangle gently", "Leave-in or hair oil on ends", "Protective style (loose braid or bun)"],
    night: ["Scalp massage (2 minutes)", "Braid or pineapple hair for sleep", "Silk/satin pillowcase"],
  },
  "body-care-glow-up": {
    morning: ["Lukewarm shower", "Moisturizer on damp skin", "Sunscreen on exposed skin", "Glass of water"],
    night: ["Gentle cleanse (face)", "Moisturizer — face and body", "Lip balm + hand cream", "Lights out at a regular time"],
  },
};

export function getRoutineSteps(category: string, content: string): RoutineSteps {
  return (
    stepsFromContent(content) ??
    CATEGORY_DEFAULTS[category] ??
    CATEGORY_DEFAULTS["skincare-routine"]
  );
}
