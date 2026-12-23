import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import ChartLightbox from "@/components/ChartLightbox";
import EmailCapture from "@/components/EmailCapture";
import Faq from "@/components/Faq";
import PinterestCta from "@/components/PinterestCta";
import PostCard from "@/components/PostCard";
import RoutineChecklist from "@/components/RoutineChecklist";
import SaveButton from "@/components/SaveButton";
import ShareActions from "@/components/ShareActions";
import { AdSlot } from "@/components/Ads";
import { chartPngPath } from "@/lib/format";
import { getRoutineSteps } from "@/lib/routine-steps";
import {
  extractHeadings,
  formatDate,
  getAllPosts,
  getAdjacentPosts,
  getPost,
  getReadingTime,
  getRelatedPosts,
  slugifyHeading,
} from "@/lib/posts";
import { SITE_NAME, SITE_URL, pillarBySlug } from "@/lib/site";

function nodeText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join("");
  if (node && typeof node === "object" && "props" in node) {
    return nodeText((node as { props?: { children?: ReactNode } }).props?.children);
  }
  return "";
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const url = `${SITE_URL}/blog/${post.slug}`;
  const chartPng = chartPngPath(post.chartImage);
  const ogImage = `/og/${post.slug}.png`;
  const images = [
    {
      url: ogImage,
      width: 1200,
      height: 630,
      alt: `${post.title} — ${SITE_NAME} routine chart`,
    },
  ];

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      section: pillarBySlug(post.category)?.name,
      tags: post.keywords,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: images.map((i) => i.url),
    },
    other: {
      // Pinterest rich pin: keyword-rich description + the portrait chart.
      "pinterest:description":
        post.pinterestDescription ?? post.description,
      ...(chartPng ? { "pinterest:media": `${SITE_URL}${chartPng}` } : {}),
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const pillar = pillarBySlug(post.category);
  const related = getRelatedPosts(post, 3);
  const { previous, next } = getAdjacentPosts(post);
  const headings = extractHeadings(post.content);
  const readingTime = getReadingTime(post.content);
  const url = `${SITE_URL}/blog/${post.slug}`;
  const chartPng = chartPngPath(post.chartImage);
  const mediaUrl = chartPng ? `${SITE_URL}${chartPng}` : undefined;

  // Only posts that actually discuss active ingredients get the Mix Checker
  // callout — hair/body basics do not need it.
  const mixRelevant =
    /retinol|vitamin c|niacinamide|salicylic|glycolic|benzoyl|azelaic|hyaluronic|exfoliat|\bacids?\b/i.test(
      `${post.title} ${post.description} ${post.keywords.join(" ")} ${post.content}`,
    );

  const seenHeadingIds = new Map<string, number>();
  const headingId = (children: ReactNode) => {
    const base = slugifyHeading(nodeText(children));
    if (!base) return undefined;
    const count = seenHeadingIds.get(base) ?? 0;
    seenHeadingIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  };

  const mdxComponents = {
    AdSlot,
    h2: ({ children }: { children?: ReactNode }) => (
      <h2 id={headingId(children)}>{children}</h2>
    ),
    h3: ({ children }: { children?: ReactNode }) => (
      <h3 id={headingId(children)}>{children}</h3>
    ),
  };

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
      ...(pillar
        ? [
            {
              "@type": "ListItem",
              position: 3,
              name: pillar.name,
              item: `${SITE_URL}/category/${pillar.slug}`,
            },
            {
              "@type": "ListItem",
              position: 4,
              name: post.title,
              item: url,
            },
          ]
        : [
            {
              "@type": "ListItem",
              position: 3,
              name: post.title,
              item: url,
            },
          ]),
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: `${SITE_URL}/og/${post.slug}.png`,
    author: {
      "@type": "Organization",
      name: `${SITE_NAME} Team`,
      url: `${SITE_URL}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
    keywords: post.keywords.join(", "),
  };

  const faqJsonLd = post.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      }
    : null;

  return (
    <article id="top" className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      ) : null}

      <nav aria-label="Breadcrumb" className="text-sm text-ink/60">
        <Link href="/" className="hover:text-rose">Home</Link>
        {" / "}
        <Link href="/blog" className="hover:text-rose">Routines</Link>
        {pillar ? (
          <>
            {" / "}
            <Link href={`/category/${pillar.slug}`} className="hover:text-rose">
              {pillar.name}
            </Link>
          </>
        ) : null}
      </nav>

      {post.coverImage ? (
        <figure className="mt-5 overflow-hidden rounded-3xl border border-blush/50 bg-white shadow-sm">
          {/* Plain <img>: static export, no image optimizer needed. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.coverImage}
            alt={`${post.title} — cover`}
            width={1200}
            height={630}
            loading="eager"
            fetchPriority="high"
            className="aspect-[1200/630] w-full object-cover"
          />
        </figure>
      ) : null}

      <h1 className="mt-4 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
        {post.title}
      </h1>
      <p className="mt-3 text-sm text-ink/60">
        By{" "}
        <Link href="/about" className="font-medium text-ink/80 hover:text-rose">
          {SITE_NAME} Team
        </Link>
        {" · "}
        {formatDate(post.date)}
        {post.updated && post.updated !== post.date
          ? ` · Updated ${formatDate(post.updated)}`
          : ""}
        {" · "}
        {readingTime} min read
        {pillar ? ` · ${pillar.name}` : ""}
      </p>
      <p className="mt-4 text-lg leading-relaxed text-ink/75">
        {post.description}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <SaveButton slug={post.slug} />
        <ShareActions
          url={url}
          title={post.title}
          description={post.pinterestDescription ?? post.description}
          mediaUrl={mediaUrl}
        />
      </div>

      {post.chartImage ? (
        <ChartLightbox
          src={post.chartImage}
          downloadSrc={chartPng}
          alt={`${post.title} — routine chart`}
          title={post.title}
          slug={post.slug}
        />
      ) : null}

      {headings.length >= 2 ? (
        <nav
          aria-label="Table of contents"
          className="no-print mt-8 rounded-3xl border border-blush/40 bg-white/80 p-5"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-sage-deep">
            In this routine
          </p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {headings.map((h) => (
              <li key={h.id} className={h.level === 3 ? "pl-4" : ""}>
                <a
                  href={`#${h.id}`}
                  className="text-ink/80 transition hover:text-rose hover:underline"
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      <div className="prose mt-10">
        <MDXRemote
          source={post.content}
          components={mdxComponents}
          options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
        />
      </div>

      {/* Interactive daily checklist — steps parsed from this post's chart
          table when present, otherwise per-category defaults. */}
      <RoutineChecklist
        slug={post.slug}
        steps={getRoutineSteps(post.category, post.content)}
      />

      {mixRelevant ? (
        <aside className="no-print mt-12 rounded-3xl border border-sage/40 bg-sage/10 px-6 py-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">
              Can I mix this with&hellip;?
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-ink/75">
              Retinol, vitamin C, niacinamide, exfoliating acids — check whether
              two ingredients are safe to layer or better split AM/PM.
            </p>
          </div>
          <Link
            href="/mix-checker"
            className="mt-4 inline-block shrink-0 rounded-full bg-sage-deep px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sage-deep/90 sm:mt-0"
          >
            Check the mix →
          </Link>
        </aside>
      ) : null}

      {/* Free chart download CTA */}
      <section className="no-print mt-12 rounded-3xl border border-blush/40 bg-blush/20 px-6 py-8 text-center">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Get the free printable chart
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/75">
          Print it, stick it on your mirror, and follow the steps without
          thinking. Free, no sign-up.
        </p>
        <Link
          href={`/download/${post.slug}`}
          className="mt-5 inline-block rounded-full bg-rose px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-rose/90"
        >
          Download free chart
        </Link>
      </section>

      {post.faq?.length ? <Faq items={post.faq} /> : null}

      <PinterestCta />
      <EmailCapture source={`post:${post.slug}`} className="mt-12" />

      <div className="mt-12 flex flex-col gap-4 border-t border-blush/40 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-ink/55">
          Disclaimer: This article is general information about skincare and
          hair care routines, not medical advice. Everyone&apos;s skin is
          different — patch test new products, introduce one active at a time,
          and see a dermatologist for persistent skin or scalp problems. See our{" "}
          <Link href="/disclaimer" className="underline">
            full disclaimer
          </Link>
          .
        </p>
        <a
          href="#top"
          className="no-print shrink-0 self-start rounded-full border border-blush/60 bg-white px-4 py-1.5 text-xs font-semibold text-ink/80 transition hover:bg-blush/20 hover:text-ink"
        >
          Back to top ↑
        </a>
      </div>

      {previous || next ? (
        <nav
          aria-label="Previous and next routine"
          className="no-print mt-12 grid gap-4 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={`/blog/${previous.slug}`}
              className="group rounded-2xl border border-blush/40 bg-white p-4 transition hover:border-rose/40 hover:shadow-sm"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                ← Previous routine
              </span>
              <span className="mt-1 block font-display text-base font-semibold leading-snug text-ink transition group-hover:text-rose">
                {previous.title}
              </span>
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}
          {next ? (
            <Link
              href={`/blog/${next.slug}`}
              className="group rounded-2xl border border-blush/40 bg-white p-4 text-right transition hover:border-rose/40 hover:shadow-sm"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                Next routine →
              </span>
              <span className="mt-1 block font-display text-base font-semibold leading-snug text-ink transition group-hover:text-rose">
                {next.title}
              </span>
            </Link>
          ) : null}
        </nav>
      ) : null}

      {related.length ? (
        <section aria-label="Related routines" className="mt-14">
          <h2 className="font-display text-2xl font-semibold text-ink">
            Keep glowing
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((rel) => (
              <PostCard key={rel.slug} post={rel} />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
