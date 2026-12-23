# The Skin Chart — Skincare + Hair Care Blog

Next.js (App Router, TypeScript) static-export blog. MDX posts, Pinterest-ready
routine charts, SEO metadata + FAQ schema, AdSense/Adsterra placeholders that
render nothing until you add your IDs. Deploys free on Netlify / Cloudflare Pages.

Brand name, contact email and Pinterest URL live in `src/lib/site.ts`. Set
`NEXT_PUBLIC_SITE_URL` to the production domain (`https://theskinchart.com`)
so canonical URLs, sitemap, robots.txt and OG tags point there.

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
Brand name/tagline live in `src/lib/site.ts`; the contact inbox is set there
too (`CONTACT_EMAIL` — currently `hello@theskinchart.com`).

## Add a new post

1. Create `content/posts/my-new-routine.mdx` (file name = URL slug).
2. Frontmatter:

```yaml
---
title: "Skincare Routine for Dry Skin (Winter Edition)"
description: "One or two sentences with the main keyword — used in Google + Pinterest."
date: "2026-12-20"
updated: "2026-12-24"          # optional; drives sitemap lastmod + dateModified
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
   chart page automatically. A branded 1200×630 OG card is generated into
   `public/og/<slug>.png` before every dev/build run (`npm run og:generate`
   to run it manually).

Post structure that works (from the plan): hook intro → chart table →
step-by-step → common mistakes → FAQ → internal links to 2–3 related posts.
Safe-advice rules: no fake before/after, no miracle/fairness claims, no
disease/medicine advice; the disclaimer line is added automatically.

## Dates and updates

Dates are part of our editorial record, so they must stay honest:

- `date` is the day a post is first published. **Never rewrite or backdate it**
  to fake a publishing cadence. New posts are dated the day they go live.
- `updated` is optional and is set only when the post's content, chart or
  facts meaningfully change. It drives `dateModified` in Article JSON-LD, the
  visible "Updated ..." line in the byline, and `lastmod` in `sitemap.xml`.
- `npm run content:dates` (`scripts/stagger-dates.mjs`) is disabled: it used
  to stretch post dates across the season and now exits without touching
  files. Fix a wrong date by editing that post's frontmatter directly.
- In `sitemap.ts`, posts use `updated ?? date`; `/blog` and category hubs use
  the newest post date in their scope; static, tool and legal pages omit
  `lastmod` rather than stamping the build time. `changefreq` is not emitted.

## Add AdSense / Adsterra

All in `.env.local` locally + host env settings in production:

```bash
# After AdSense approval (apply after ~15–20 quality posts + custom domain):
NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXXXXXXXXXXX

# Adsterra Social Bar script URL from the Adsterra dashboard:
NEXT_PUBLIC_ADSTERRA_SOCIAL_BAR_SRC=https://…

# Adsterra DirectLink — optional secondary link on /download pages:
NEXT_PUBLIC_ADSTERRA_DIRECTLINK=https://…
```

- Until `NEXT_PUBLIC_ADSENSE_ID` is set, **no ad code renders anywhere** —
  clean for AdSense review.
- In-article slots: `<AdSlot slot="..." />` in MDX, with slot IDs from AdSense.
- The chart PNG download is always the primary button. If a DirectLink is set
  it appears as a clearly labelled secondary link; the chart is always
  directly viewable. No fake buttons, no self-clicks — keep the accounts safe.
- Keep Adsterra formats that don't risk the AdSense account (no popunders on
  AdSense pages). AdSense is the main income; Adsterra is extra.

## Analytics (optional)

Both tags are opt-in via env vars — with no IDs set, the site loads nothing and
sends no events.

```bash
# Umami website ID (cloud or self-hosted)
NEXT_PUBLIC_UMAMI_WEBSITE_ID=
NEXT_PUBLIC_UMAMI_SRC=https://cloud.umami.is/script.js

# Pinterest Tag ID
NEXT_PUBLIC_PINTEREST_TAG_ID=
```

Custom events sent to both tags when available:

| Event | Fired when |
| --- | --- |
| `pin_click` | Any "Pin on Pinterest" / "Save to Pinterest" button |
| `quiz_complete` | Visitor reaches the Routine Quiz results |
| `checklist_done` | Every step in a daily checklist is ticked |
| `affiliate_click` | The Adsterra partner link on a download page |

Add `data-event="pin_click"` (plus optional `data-event-label="…"`) to any
server-rendered link to track clicks declaratively.

## Newsletter lead magnet (optional)

The "5 free printable starter charts" form posts JSON (`{ email, source }`) to
whatever endpoint you configure — Formspree, Buttondown, ConvertKit, a Worker,
etc. With no endpoint set, the form renders nowhere.

```bash
NEXT_PUBLIC_NEWSLETTER_ENDPOINT=https://…
```

It appears in the footer, at the end of every post, and in a compact block on
each `/download/<slug>` chart page (with a honeypot field and inline
success/error states). The chart download itself is never gated behind it.

## ads.txt

`public/ads.txt` holds a commented template only — no placeholder publisher
IDs are active. When AdSense or another network approves the site, uncomment
the matching line in `public/ads.txt` and paste in the real ID from your
dashboard, then redeploy and check `https://theskinchart.com/ads.txt`.

## Quality checks

```bash
npm test            # unit tests: mix checker, routine steps, streak logic
npm run typecheck   # TypeScript
npm run validate    # content/frontmatter checks: duplicate titles/descriptions,
                    # description + title lengths, date/updated sanity
npm run build       # static export into out/
```

GitHub Actions runs all four on every push to `main` and on pull requests
(`.github/workflows/ci.yml`).

## Image helpers

```bash
npm run hero:optimize   # hero JPG → AVIF + WebP (≤1200px wide)
npm run icons:generate  # PWA 192/512, maskable icon, apple-touch-icon
npm run og:generate     # per-post 1200×630 social cards
npm run charts:png      # SVG charts → 1000×1500 PNGs
```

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
public/hero/            hero JPGs + generated AVIF/WebP versions
public/og/              generated 1200×630 social cards (gitignored)
public/manifest.webmanifest + PWA/apple icons
scripts/                chart, OG, hero and icon helpers
src/app/                pages: home, blog, blog/page/[page], blog/[slug],
                        category/[slug], download/[slug], checklist, saved,
                        quiz, mix-checker, about, privacy, disclaimer,
                        contact, sitemap.ts, robots.ts
src/lib/hub-content.ts  /blog + category hub intros and 3-question FAQs
src/lib/blog-pages.ts   /blog page size (24) and pagination helpers
src/components/         Header, Footer, PostCard, ChartLightbox, RoutineChecklist,
                        MixChecker, HeroSlider, EmailCapture, Ads, Analytics
src/lib/site.ts         brand, SITE_URL, Pinterest URL, 5 pillars
src/lib/posts.ts        MDX loading, adjacent/related posts
src/lib/track.ts        analytics event helper
```

## Still to fill in before launch

- [ ] Buy final domain → set `NEXT_PUBLIC_SITE_URL`
- [x] Real contact email in `src/lib/site.ts`
- [ ] Pinterest business account + claim website + boards per pillar
- [ ] Google Search Console + submit sitemap
- [ ] 15–20 posts → apply AdSense → set `NEXT_PUBLIC_ADSENSE_ID`
- [ ] Adsterra Social Bar + DirectLink env vars
- [ ] Replace commented placeholder publisher IDs in `public/ads.txt` with real approved IDs
- [ ] Umami / Pinterest Tag IDs (optional)
- [ ] Replace placeholder SVG charts with designed pin/chart images as you go
