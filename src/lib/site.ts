/**
 * Single place to change brand + domain.
 * When the final domain is bought, set NEXT_PUBLIC_SITE_URL in .env.local
 * (and in Netlify / Cloudflare Pages env settings) — nothing else to edit.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com"
).replace(/\/$/, "");

export const SITE_NAME = "The Skin Chart";
export const SITE_TAGLINE =
  "Simple skincare & hair care routines, charts and checklists you can actually follow.";
export const SITE_DESCRIPTION =
  "Simple skincare and hair care routines by skin type — step-by-step charts for dry, oily and acne-prone skin, Korean skincare and hair growth.";

export const CONTACT_EMAIL = "hello@theskinchart.com";

/** Pinterest profile — visitors can follow from the footer. */
export const PINTEREST_URL =
  process.env.NEXT_PUBLIC_PINTEREST_URL ?? "https://www.pinterest.com/TheSkinChart/";

export interface Pillar {
  slug: string;
  name: string;
  description: string;
}

/** The 6 content pillars from the plan. Post frontmatter `category` uses these slugs. */
export const PILLARS: Pillar[] = [
  {
    slug: "skincare-routine",
    name: "Skincare Routine by Skin Type",
    description:
      "Morning and night routines for oily, dry, acne-prone, sensitive and combination skin — in the correct order, with charts.",
  },
  {
    slug: "korean-skincare",
    name: "Korean Skincare",
    description:
      "Glass skin routines, the 7-skin method and gentle Korean skincare steps for beginners — hydrating, lightweight charts for every skin type.",
  },
  {
    slug: "skin-concerns",
    name: "Dark Spots, Dark Circles & Barrier Repair",
    description:
      "Gentle, honest routines for dark spots, dark circles, dry skin and a damaged skin barrier — what helps, what to avoid, and realistic timelines.",
  },
  {
    slug: "hair-care",
    name: "Hair Growth & Hair Care",
    description:
      "Weekly hair care charts, scalp detox, hair growth routines and gentle care for dry, frizzy or curly hair at home — with realistic timelines.",
  },
  {
    slug: "body-care-glow-up",
    name: "Body Care & Glow-Up",
    description:
      "Shower routines, body care steps and 7- and 30-day glow-up checklists for smoother, brighter skin and healthier-looking hair.",
  },
  {
    slug: "makeup-beauty",
    name: "Makeup & Beauty",
    description:
      "Simple makeup charts for beginners — natural no-makeup looks, blush placement, lip combos and 5-minute everyday routines you can actually recreate.",
  },
];

export function pillarBySlug(slug: string): Pillar | undefined {
  return PILLARS.find((p) => p.slug === slug);
}

/** Curated slugs for the "Most loved charts" row on the homepage (missing slugs are skipped). */
export const POPULAR_CHART_SLUGS: string[] = [
  "dry-skin-treatment-at-home",
  "skincare-routine-for-acne-prone-skin",
  "azelaic-acid-for-beginners",
  "glass-skin-routine",
  "hair-care-routine-at-home",
  "sunscreen-guide-chart",
];
