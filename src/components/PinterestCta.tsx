import { PinterestIcon } from "@/components/icons";
import { PINTEREST_URL, SITE_NAME } from "@/lib/site";

/**
 * "Follow on Pinterest" call to action.
 * - `hero`: compact pill used just below the homepage hero.
 * - `post`: full card shown at the end of a routine.
 */
export default function PinterestCta({
  variant = "post",
}: {
  variant?: "hero" | "post";
}) {
  if (variant === "hero") {
    return (
      <a
        href={PINTEREST_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-event="pin_click"
        className="inline-flex items-center gap-2 rounded-full border border-blush/60 bg-white px-4 py-2 text-sm font-semibold text-ink/80 transition hover:border-rose/50 hover:text-rose"
      >
        <PinterestIcon className="h-4 w-4" />
        Follow on Pinterest
      </a>
    );
  }

  return (
    <section className="no-print mt-12 rounded-3xl border border-blush/40 bg-white px-6 py-7 text-center shadow-sm">
      <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-blush/25 text-rose">
        <PinterestIcon className="h-5 w-5" />
      </span>
      <h2 className="mt-3 font-display text-xl font-semibold text-ink">
        Follow {SITE_NAME} on Pinterest
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/70">
        New routine charts, daily checklists and seasonal glow-up guides — save
        them now and find them when you need them.
      </p>
      <a
        href={PINTEREST_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-event="pin_click"
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-rose px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rose/90"
      >
        <PinterestIcon className="h-4 w-4" />
        Follow on Pinterest
      </a>
    </section>
  );
}
