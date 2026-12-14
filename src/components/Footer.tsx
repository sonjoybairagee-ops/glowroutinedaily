import Link from "next/link";
import EmailCapture from "@/components/EmailCapture";
import SavedLink from "@/components/SavedLink";
import { PinterestIcon } from "@/components/icons";
import { PILLARS, PINTEREST_URL, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export default function Footer() {
  const newsletterEndpoint = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT;

  return (
    <footer className="mt-16 border-t border-blush/40 bg-white/60">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 object-contain"
            />
            <span>{SITE_NAME}</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">
            {SITE_TAGLINE}
          </p>
          <a
            href={PINTEREST_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow ${SITE_NAME} on Pinterest`}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-blush/60 bg-white px-4 py-2 text-sm font-semibold text-ink/80 transition hover:border-rose/50 hover:text-rose"
          >
            <PinterestIcon className="h-4 w-4" />
            Follow on Pinterest
          </a>
        </div>
        <nav aria-label="Categories">
          <p className="text-sm font-semibold uppercase tracking-wide text-ink/60">
            Routines
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {PILLARS.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/category/${p.slug}`}
                  className="text-ink/80 hover:text-rose"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Site">
          <p className="text-sm font-semibold uppercase tracking-wide text-ink/60">
            Site
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/blog" className="text-ink/80 hover:text-rose">All routines</Link></li>
            <li><Link href="/checklist" className="text-ink/80 hover:text-rose">Daily checklist</Link></li>
            <li><Link href="/quiz" className="text-ink/80 hover:text-rose">Routine Quiz</Link></li>
            <li><Link href="/mix-checker" className="text-ink/80 hover:text-rose">Mix Checker</Link></li>
            <li><SavedLink className="text-ink/80 hover:text-rose" /></li>
            <li><Link href="/about" className="text-ink/80 hover:text-rose">About</Link></li>
            <li><Link href="/contact" className="text-ink/80 hover:text-rose">Contact</Link></li>
            <li><Link href="/privacy" className="text-ink/80 hover:text-rose">Privacy Policy</Link></li>
            <li><Link href="/disclaimer" className="text-ink/80 hover:text-rose">Disclaimer</Link></li>
            <li><a href="/feed.xml" className="text-ink/80 hover:text-rose">RSS Feed</a></li>
          </ul>
        </nav>
      </div>

      {newsletterEndpoint ? (
        <div className="mx-auto max-w-5xl px-4 pb-8 sm:px-6">
          <EmailCapture source="footer" compact />
        </div>
      ) : null}

      <div className="border-t border-blush/30 px-4 py-5 text-center">
        <p className="text-xs text-ink/60">
          © {new Date().getFullYear()} {SITE_NAME}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-ink/60">
          General information only — not medical advice. See our{" "}
          <Link href="/disclaimer" className="underline hover:text-rose">
            full disclaimer
          </Link>
          .
        </p>
      </div>
    </footer>
  );
}
