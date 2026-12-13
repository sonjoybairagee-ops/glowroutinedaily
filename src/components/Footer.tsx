import Link from "next/link";
import { PILLARS, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export default function Footer() {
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
                  {p.emoji} {p.name}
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
            <li><Link href="/quiz" className="text-ink/80 hover:text-rose">Routine Quiz</Link></li>
            <li><Link href="/mix-checker" className="text-ink/80 hover:text-rose">Mix Checker</Link></li>
            <li><Link href="/about" className="text-ink/80 hover:text-rose">About</Link></li>
            <li><Link href="/contact" className="text-ink/80 hover:text-rose">Contact</Link></li>
            <li><Link href="/privacy" className="text-ink/80 hover:text-rose">Privacy Policy</Link></li>
            <li><Link href="/disclaimer" className="text-ink/80 hover:text-rose">Disclaimer</Link></li>
            <li><a href="/feed.xml" className="text-ink/80 hover:text-rose">RSS Feed</a></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-blush/30 py-4 text-center text-xs text-ink/50">
        © {new Date().getFullYear()} {SITE_NAME}. General information only — not
        medical advice.
      </div>
    </footer>
  );
}
