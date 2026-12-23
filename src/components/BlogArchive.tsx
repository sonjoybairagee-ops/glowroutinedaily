import Link from "next/link";
import { notFound } from "next/navigation";
import BlogBrowser from "@/components/BlogBrowser";
import Faq from "@/components/Faq";
import Pagination from "@/components/Pagination";
import {
  BLOG_PAGE_SIZE,
  blogPagePath,
  getBlogPagePosts,
  getBlogTotalPages,
} from "@/lib/blog-pages";
import { BLOG_HUB } from "@/lib/hub-content";
import { getAllPosts } from "@/lib/posts";
import { faqJsonLd } from "@/lib/seo";
import { PILLARS, SITE_URL } from "@/lib/site";

/**
 * Server-rendered /blog archive. Page 1 is /blog, pages 2..N are
 * /blog/page/N. Each page ships 24 real post cards plus crawlable pagination,
 * and hydrates into the client-side search/filter browser.
 */
export default function BlogArchive({ page }: { page: number }) {
  const allPosts = getAllPosts();
  const totalPages = getBlogTotalPages(allPosts.length);
  if (page < 1 || page > totalPages) notFound();

  const { posts: pagePosts, startIndex } = getBlogPagePosts(allPosts, page);
  const posts = pagePosts.map(({ content: _content, ...meta }) => meta);
  const totalPosts = allPosts.length;
  const url = `${SITE_URL}${blogPagePath(page)}`;
  const faqLd = faqJsonLd(BLOG_HUB.faq);

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name:
      page === 1
        ? "All skincare and hair care routines"
        : `All skincare and hair care routines — page ${page}`,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      {faqLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      ) : null}

      <nav aria-label="Breadcrumb" className="text-sm text-ink/60">
        <Link href="/" className="hover:text-rose">
          Home
        </Link>
        {" / "}
        {page === 1 ? (
          <span className="text-ink/85">Routines</span>
        ) : (
          <>
            <Link href="/blog" className="hover:text-rose">
              Routines
            </Link>
            {` / Page ${page}`}
          </>
        )}
      </nav>

      <h1 className="mt-4 font-display text-3xl font-semibold text-ink sm:text-4xl">
        {page === 1 ? "All routines" : `All routines — page ${page}`}
      </h1>
      {page === 1 ? (
        <p className="mt-3 max-w-3xl leading-relaxed text-ink/70">
          {BLOG_HUB.intro}
        </p>
      ) : (
        <p className="mt-3 max-w-2xl text-ink/70">
          Page {page} of {totalPages}. Browse every chart-based skincare, Korean
          skincare, hair care, body care and makeup routine — newest first.
        </p>
      )}

      <BlogBrowser
        posts={posts}
        pillars={PILLARS}
        indexUrl="/search-index.json"
        totalCount={totalPosts}
        pageSize={BLOG_PAGE_SIZE}
        initialVisibleCount={BLOG_PAGE_SIZE}
        paginated
        startIndex={startIndex}
        pagination={
          <Pagination currentPage={page} totalPages={totalPages} />
        }
      />

      {page === 1 ? <Faq items={BLOG_HUB.faq} /> : null}
    </div>
  );
}
