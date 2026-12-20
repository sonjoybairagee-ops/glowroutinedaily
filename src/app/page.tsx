import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import PillarIcon from "@/components/PillarIcon";
import PinterestCta from "@/components/PinterestCta";
import PostCard from "@/components/PostCard";
import { CheckIcon, SearchIcon } from "@/components/icons";
import { getAllPosts } from "@/lib/posts";
import { POPULAR_SEARCHES } from "@/lib/search";
import { PILLARS, SITE_NAME } from "@/lib/site";

export default function HomePage() {
  const posts = getAllPosts();
  const latest = posts.slice(0, 6);
  const countByCategory = posts.reduce<Record<string, number>>((acc, p) => {
    acc[p.category] = (acc[p.category] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-blush/40">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-blush/30 via-cream to-cream"
        />
        <div
          aria-hidden="true"
          className="absolute -left-24 top-4 -z-10 h-72 w-72 rounded-full bg-sage/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -right-20 top-20 -z-10 h-80 w-80 rounded-full bg-blush/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-rose/30 to-transparent"
        />

        <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="text-center lg:col-span-6 lg:text-left">
            <p className="inline-flex items-center gap-2 rounded-full border border-blush/70 bg-white/70 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-sage-deep shadow-sm backdrop-blur">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-rose"
              />
              Skincare · Hair Care · Glow-Up
            </p>

            <h1 className="mx-auto mt-6 max-w-xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:mx-0 lg:text-[3.4rem]">
              <span className="block">Simple routines.</span>
              <span className="block">Clear charts.</span>
              <span className="block">
                A little <em className="font-normal italic text-rose">glow</em>,
              </span>
              <span className="block">every day.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-ink/70 sm:text-lg lg:mx-0">
              No 12-step confusion — just the right steps, in the right order,
              for your skin and hair type. Pin the chart, print it, and follow
              it at the mirror.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link
                href="/blog"
                className="group inline-flex items-center gap-2 rounded-full bg-rose px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(192,101,114,0.8)] transition duration-300 hover:-translate-y-0.5 hover:bg-rose/95 hover:shadow-[0_18px_35px_-14px_rgba(192,101,114,0.9)]"
              >
                Browse all routines
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
              <Link
                href="/quiz"
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/75 px-6 py-3 text-sm font-semibold text-ink shadow-sm backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-rose/40 hover:text-rose"
              >
                Find my routine
              </Link>
            </div>

            <ul className="mx-auto mt-8 flex max-w-md flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-ink/70 lg:mx-0 lg:justify-start">
              <li className="flex items-center gap-1.5">
                <CheckIcon className="h-3.5 w-3.5 text-sage-deep" />
                {posts.length} free routine charts
              </li>
              <li className="flex items-center gap-1.5">
                <CheckIcon className="h-3.5 w-3.5 text-sage-deep" />
                Printable &amp; pinnable
              </li>
              <li className="flex items-center gap-1.5">
                <CheckIcon className="h-3.5 w-3.5 text-sage-deep" />
                No sign-up
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <HeroSlider />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <section
          aria-label="Find a routine"
          className="mt-8 rounded-3xl border border-blush/50 bg-white/80 p-5 shadow-sm sm:p-6"
        >
          <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-deep">
                Find it fast
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
                Search all {posts.length} routines
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-ink/65">
                Type a concern, skin type or step — for example{" "}
                <span className="font-medium text-ink/80">
                  “dry skin treatment”
                </span>
                .
              </p>
            </div>

            <form
              action="/blog"
              method="get"
              role="search"
              className="lg:col-span-7"
            >
              <div className="flex gap-2">
                <label className="relative block flex-1">
                  <span className="sr-only">Search routines</span>
                  <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
                  <input
                    type="search"
                    name="q"
                    placeholder="Search: dry skin treatment, dark spots, hair growth..."
                    className="w-full rounded-full border border-blush/60 bg-white py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink/45 focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/20"
                  />
                </label>
                <button
                  type="submit"
                  className="rounded-full bg-rose px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose/90"
                >
                  Search
                </button>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                <span className="font-medium text-ink/45">Popular:</span>
                {POPULAR_SEARCHES.map((item) => (
                  <Link
                    key={item.query}
                    href={`/blog?q=${encodeURIComponent(item.query)}`}
                    className="rounded-full border border-blush/50 bg-white/70 px-3 py-1 text-ink/65 transition hover:border-rose/40 hover:text-rose"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </form>
          </div>
        </section>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-blush/40 bg-white/70 px-4 py-3 sm:justify-between">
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
            <Link
              href="/blog"
              className="text-sm font-medium text-rose hover:underline"
            >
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
    </>
  );
}
