import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogBrowser from "@/components/BlogBrowser";
import Faq from "@/components/Faq";
import PillarIcon from "@/components/PillarIcon";
import { categoryHub } from "@/lib/hub-content";
import { getPostsByCategory } from "@/lib/posts";
import { faqJsonLd } from "@/lib/seo";
import { PILLARS, SITE_NAME, SITE_URL, pillarBySlug } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return PILLARS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pillar = pillarBySlug(slug);
  if (!pillar) return {};
  return {
    title: pillar.name,
    description: pillar.description,
    alternates: { canonical: `/category/${pillar.slug}` },
    openGraph: {
      title: `${pillar.name} | ${SITE_NAME}`,
      description: pillar.description,
      url: `/category/${pillar.slug}`,
      images: [{ url: "/og-default.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${pillar.name} | ${SITE_NAME}`,
      description: pillar.description,
      images: ["/og-default.png"],
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pillar = pillarBySlug(slug);
  if (!pillar) notFound();

  const posts = getPostsByCategory(slug);
  const url = `${SITE_URL}/category/${pillar.slug}`;
  const hub = categoryHub(pillar.slug);
  const hubFaqLd = faqJsonLd(hub?.faq);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Routines",
        item: `${SITE_URL}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: pillar.name,
        item: url,
      },
    ],
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${pillar.name} routines`,
    description: pillar.description,
    url,
    numberOfItems: posts.length,
    itemListElement: posts.map((post, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: post.title,
      url: `${SITE_URL}/blog/${post.slug}`,
    })),
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {posts.length ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
      ) : null}
      {hubFaqLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hubFaqLd) }}
        />
      ) : null}
      <nav aria-label="Breadcrumb" className="text-sm text-ink/60">
        <Link href="/" className="hover:text-rose">Home</Link>
        {" / "}
        <Link href="/blog" className="hover:text-rose">Routines</Link>
        {" / "}
        <span className="text-ink/85">{pillar.name}</span>
      </nav>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-blush/60 bg-blush/15 text-sage-deep">
          <PillarIcon slug={pillar.slug} className="h-7 w-7" />
        </span>
        <span className="rounded-full bg-blush/25 px-3 py-1 text-xs font-semibold text-ink/80">
          {posts.length} {posts.length === 1 ? "routine" : "routines"}
        </span>
      </div>
      <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
        {pillar.name}
      </h1>
      <p className="mt-3 max-w-2xl text-ink/70">{pillar.description}</p>
      {hub ? (
        <p className="mt-3 max-w-3xl leading-relaxed text-ink/70">
          {hub.intro}
        </p>
      ) : null}
      <p className="mt-2 text-sm text-ink/60">
        Looking for a different concern?{" "}
        <Link href="/blog" className="font-medium text-rose hover:underline">
          Search all routines →
        </Link>
      </p>

      {posts.length ? (
        <BlogBrowser
          posts={posts}
          pillars={PILLARS}
          totalCount={posts.length}
          pageSize={posts.length}
          initialVisibleCount={posts.length}
          showCategoryFilter={false}
          showSavedFilter={false}
          searchAllHref="/blog"
        />
      ) : (
        <p className="mt-10 rounded-3xl border border-dashed border-blush bg-white/60 px-6 py-10 text-center text-ink/70">
          Routines for this category are coming soon.
        </p>
      )}

      {hub ? <Faq items={hub.faq} /> : null}
    </div>
  );
}
