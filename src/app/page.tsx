import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import PillarIcon from "@/components/PillarIcon";
import PinterestCta from "@/components/PinterestCta";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";
import { PILLARS, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export default function HomePage() {
  const posts = getAllPosts();
  const latest = posts.slice(0, 6);
  const countByCategory = posts.reduce<Record<string, number>>((acc, p) => {
    acc[p.category] = (acc[p.category] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      {/* Hero */}
      <section className="grid items-center gap-8 py-10 sm:py-16 lg:grid-cols-12 lg:gap-10">
        <div className="text-center lg:col-span-6 lg:text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sage-deep">
            Skincare · Hair Care · Glow-Up
          </p>
          <h1 className="mx-auto mt-4 max-w-xl font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl lg:mx-0">
            Simple routines. Clear charts. A little glow, every day.
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-ink/70 sm:text-lg lg:mx-0">
            {SITE_TAGLINE} No 12-step confusion — just the right steps, in the
            right order, for your skin and hair type.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link
              href="/blog"
              className="rounded-full bg-rose px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-rose/90"
            >
              Browse all routines
            </Link>
            <Link
              href="/quiz"
              className="rounded-full border border-blush bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:bg-blush/20"
            >
              Find my routine
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6">
          <HeroSlider />
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-blush/40 bg-white/70 px-4 py-3 sm:justify-between">
        <p className="text-sm text-ink/70">
          New routine charts every week — save them on Pinterest.
        </p>
        <PinterestCta variant="hero" />
      </div>

      {/* Pillars */}
      <section aria-label="Routine categories" className="mt-4">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Start with your goal
          </h2>
          <span className="text-xs font-medium text-ink/55">
            {posts.length} routines across {PILLARS.length} guides
          </span>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar) => {
            const count = countByCategory[pillar.slug] ?? 0;
            return (
              <Link
                key={pillar.slug}
                href={`/category/${pillar.slug}`}
                className="group flex flex-col rounded-3xl border border-blush/40 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-rose/40 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-blush/60 bg-blush/15 text-sage-deep transition duration-300 group-hover:border-rose/40 group-hover:bg-blush/30 group-hover:text-rose">
                    <PillarIcon slug={pillar.slug} className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-sage-deep">
                    {count} {count === 1 ? "routine" : "routines"}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink transition group-hover:text-rose">
                  {pillar.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">
                  {pillar.description}
                </p>
                <p className="mt-4 text-xs font-semibold text-rose">
                  Explore routines →
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Latest posts */}
      <section aria-label="Latest routines" className="mt-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Latest routines
          </h2>
          <Link href="/blog" className="text-sm font-medium text-rose hover:underline">
            View all →
          </Link>
        </div>
        {latest.length ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <p className="mt-6 text-ink/70">
            New routines are on the way — check back soon.
          </p>
        )}
      </section>

      {/* Pinterest CTA */}
      <section className="mt-16 rounded-3xl border border-sage/30 bg-sage/15 px-6 py-10 text-center">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Save your routine on Pinterest
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink/75">
          Every {SITE_NAME} routine comes with a chart you can pin, print or
          download free — so your steps are always one tap away in the
          bathroom mirror.
        </p>
        <Link
          href="/blog"
          className="mt-5 inline-block rounded-full bg-sage-deep px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sage-deep/90"
        >
          Browse all {posts.length} routine charts
        </Link>
      </section>
    </div>
  );
}
