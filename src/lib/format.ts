export interface FaqItem {
  question: string;
  answer: string;
}

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  /** ISO date, e.g. 2026-12-12 */
  date: string;
  /** Optional ISO date of the last meaningful update (defaults to `date`). */
  updated?: string;
  /** One of the pillar slugs in src/lib/site.ts */
  category: string;
  keywords: string[];
  /** Optional chart image path under /public, e.g. /charts/oily-skin-routine.svg */
  chartImage?: string;
  /** Optional 1200x630 cover image path under /public, e.g. /images/<slug>.jpg */
  coverImage?: string;
  /** Keyword-rich description used for Pinterest rich pins */
  pinterestDescription?: string;
  faq?: FaqItem[];
}

export function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Return the raster PNG path for a chart SVG (used for OG/Pinterest/download). */
export function chartPngPath(chartImage?: string): string | undefined {
  if (!chartImage) return undefined;
  return chartImage.replace(/\.svg$/i, ".png");
}
