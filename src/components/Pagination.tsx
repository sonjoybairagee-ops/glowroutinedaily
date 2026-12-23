import Link from "next/link";
import { blogPagePath } from "@/lib/blog-pages";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

/**
 * Crawlable pagination for the /blog archive. Renders real <a href> links so
 * every page is reachable without JavaScript and gets rel prev/next hints.
 */
export default function Pagination({
  currentPage,
  totalPages,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const previousPage = currentPage > 1 ? currentPage - 1 : null;
  const nextPage = currentPage < totalPages ? currentPage + 1 : null;

  return (
    <nav
      aria-label="Blog pages"
      className="no-print mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      {previousPage ? (
        <Link
          href={blogPagePath(previousPage)}
          rel="prev"
          className="inline-flex min-h-[44px] items-center rounded-full border border-blush bg-white px-4 py-2 text-sm font-semibold text-rose transition hover:border-rose/50 hover:bg-blush/15"
        >
          ← Previous
        </Link>
      ) : null}

      {pages.map((page) => {
        const active = page === currentPage;
        return (
          <Link
            key={page}
            href={blogPagePath(page)}
            aria-current={active ? "page" : undefined}
            aria-label={`Page ${page}`}
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border px-3 py-2 text-sm font-semibold transition ${
              active
                ? "border-rose bg-rose text-white"
                : "border-blush bg-white text-ink/75 hover:border-rose/50 hover:bg-blush/15 hover:text-rose"
            }`}
          >
            {page}
          </Link>
        );
      })}

      {nextPage ? (
        <Link
          href={blogPagePath(nextPage)}
          rel="next"
          className="inline-flex min-h-[44px] items-center rounded-full border border-blush bg-white px-4 py-2 text-sm font-semibold text-rose transition hover:border-rose/50 hover:bg-blush/15"
        >
          Next →
        </Link>
      ) : null}
    </nav>
  );
}
