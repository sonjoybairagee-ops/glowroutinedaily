# Glow Routine Daily — Skincare + Hair Care Blog

Next.js (App Router, TypeScript) static-export blog. MDX posts, Pinterest-ready
routine charts, SEO metadata + FAQ schema, AdSense/Adsterra placeholders that
render nothing until you add your IDs. Deploys free on Netlify / Cloudflare Pages.

Brand name in the site is **Glow Routine Daily**. The final domain is not bought
yet (GlowRoutineDaily.com was taken) — the site uses `https://example.com` as a
placeholder until you set `NEXT_PUBLIC_SITE_URL`.

## Run locally

```bash
cd ~/workspace/skincare-site
npm install
npm run dev        # http://localhost:3000
```

Production build (static export into `out/`):

```bash
npm run build
npx serve out      # optional: preview the exported site
```

## Change the domain / SITE_URL

One place only. Copy `.env.example` to `.env.local` and set:

```bash
NEXT_PUBLIC_SITE_URL=https://your-final-domain.com
```

Then set the same variable in Netlify / Cloudflare Pages env settings and
redeploy. Canonical URLs, sitemap, robots.txt and OG tags all follow it.
Brand name/tagline live in `src/lib/site.ts`; contact email placeholder is
there too (`CONTACT_EMAIL` — replace `hello@example.com`).

## Add a new post

1. Create `content/posts/my-new-routine.mdx` (file name = URL slug).
2. Frontmatter:

```yaml
---
title: "Skincare Routine for Dry Skin (Winter Edition)"
description: "One or two sentences with the main keyword — used in Google + Pinterest."
date: "2026-12-20"
category: "skincare-routine"   # pillar slug, see src/lib/site.ts PILLARS
keywords:
  - skincare routine for dry skin
chartImage: "/charts/my-chart.svg"        # optional, 1000×1500 in public/charts/
pinterestDescription: "Keyword-rich pin description with hashtags."
faq:
  - question: "…?"
    answer: "…"
---
```

3. Write the post in Markdown/MDX. Tables work (routine charts), internal
   links like `[oily skin routine](/blog/skincare-routine-for-oily-skin)` work,
   and `<AdSlot slot="1234567890" />` drops an in-article ad (renders nothing
   until AdSense is configured).
4. `npm run build` — the post appears on the homepage, `/blog`, its category
   page, the sitemap, related-posts sections, and gets a `/download/<slug>`
   chart page automatically.

Post structure that works (from the plan): hook intro → chart table →
step-by-step → common mistakes → FAQ → internal links to 2–3 related posts.
Safe-advice rules: no fake before/after, no miracle/fairness claims, no
disease/medicine advice; the disclaimer line is added automatically.

## Add AdSense / Adsterra

All in `.env.local` locally + host env settings in production:

```bash
# After AdSense approval (apply after ~15–20 quality posts + custom domain):
NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXXXXXXXXXXX

# Adsterra Social Bar script URL from the Adsterra dashboard:
NEXT_PUBLIC_ADSTERRA_SOCIAL_BAR_SRC=https://…

# Adsterra DirectLink for the honest "Download Free Chart" button:
NEXT_PUBLIC_ADSTERRA_DIRECTLINK=https://…
```

- Until `NEXT_PUBLIC_ADSENSE_ID` is set, **no ad code renders anywhere** —
  clean for AdSense review.
- In-article slots: `<AdSlot slot="..." />` in MDX, with slot IDs from AdSense.
- The download button honestly shows "Download coming soon" until the
  DirectLink is set; the chart image is always directly viewable. No fake
  buttons, no self-clicks — keep the accounts safe.
- Keep Adsterra formats that don't risk the AdSense account (no popunders on
  AdSense pages). AdSense is the main income; Adsterra is extra.

## Deploy (free)

**Netlify:** New site → import repo (or drag-and-drop the `out/` folder).
Build command `npm run build`, publish directory `out`. Add env vars above.

**Cloudflare Pages:** Create project → connect repo. Framework preset
"Next.js (Static HTML Export)" or build command `npm run build`, output
directory `out`. Add env vars above.

After deploy: add the domain, set `NEXT_PUBLIC_SITE_URL` to it, redeploy,
then submit `https://your-domain.com/sitemap.xml` in Google Search Console
and claim the site on Pinterest (rich pins meta is already in every post).

## Project structure

```
content/posts/          MDX posts (frontmatter + content)
public/charts/          1000×1500 routine chart images (Pinterest size)
src/app/                pages: home, blog, blog/[slug], category/[slug],
                        download/[slug], about, privacy, disclaimer, contact,
                        sitemap.ts, robots.ts
src/components/         Header, Footer, PostCard, Faq, Ads (placeholders)
src/lib/site.ts         brand, SITE_URL, 5 content pillars
src/lib/posts.ts        MDX loading, related posts
```

## Still to fill in before launch

- [ ] Buy final domain → set `NEXT_PUBLIC_SITE_URL`
- [ ] Real contact email in `src/lib/site.ts`
- [ ] Pinterest business account + claim website + boards per pillar
- [ ] Google Search Console + submit sitemap
- [ ] 15–20 posts → apply AdSense → set `NEXT_PUBLIC_ADSENSE_ID`
- [ ] Adsterra Social Bar + DirectLink env vars
- [ ] Replace placeholder SVG charts with designed pin/chart images as you go
