import type { Metadata } from "next";
import Link from "next/link";
import PillarIcon from "@/components/PillarIcon";
import { CONTACT_EMAIL, PILLARS, SITE_NAME } from "@/lib/site";

const TITLE = `About ${SITE_NAME}`;
const DESCRIPTION = `Who writes ${SITE_NAME}, how our skincare and hair care charts are researched and updated, and our editorial promise.`;

export const metadata: Metadata = {
  title: "About",
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: "/about",
    images: [{ url: "/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `About | ${SITE_NAME}`,
    description: DESCRIPTION,
    images: ["/og-default.png"],
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
        {TITLE}
      </h1>
      <div className="prose mt-6">
        <p>
          Skincare advice online is confusing: 12-step routines, a new
          &quot;miracle&quot; ingredient every week, and nobody telling you
          what order anything goes in. {SITE_NAME} exists to make it simple.
        </p>
        <p>
          Every routine here comes with a clear chart — the steps, in the
          correct order, for your skin or hair type. Pin it on Pinterest,
          print it for your mirror, or download the free chart and follow
          along without thinking.
        </p>

        <h2>Who writes {SITE_NAME}</h2>
        <p>
          Every routine, chart and guide on this site is researched, written
          and updated by the <strong>{SITE_NAME} Team</strong>, a small
          editorial team that focuses on practical skincare and hair care.
          We are not dermatologists or doctors, and we do not use invented
          credentials, fake reviewers or paid &quot;experts&quot;. When a
          topic needs medical expertise — persistent acne, eczema, hair loss
          or a changing mole — we say so and point you to a dermatologist.
        </p>

        <h2>How we research and update our charts</h2>
        <p>
          Each guide starts with the same question: what actually helps, and
          what is just noise? We check our advice against public guidance from
          the American Academy of Dermatology and the NHS, and against
          peer-reviewed research indexed on PubMed. Posts with a{" "}
          <strong>Sources</strong> section list the specific references behind
          the routine, with real links so you can read them yourself.
        </p>
        <p>
          Every post shows its publish date, and a separate{" "}
          <strong>Updated</strong> date appears when we meaningfully revise
          the routine, its chart or its facts. We do not backdate new posts
          to look more established, and we do not stamp an update date on a
          post unless something in it actually changed. Our sitemap follows
          the same rule: the last-modified date reflects a real content
          change, not the day the site was rebuilt.
        </p>

        <h2>What we cover</h2>
        <ul>
          {PILLARS.map((pillar) => (
            <li key={pillar.slug}>
              <PillarIcon
                slug={pillar.slug}
                className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-sage-deep"
              />
              <Link href={`/category/${pillar.slug}`}>{pillar.name}</Link>{" "}
              — {pillar.description}
            </li>
          ))}
        </ul>

        <h2>Our editorial promise</h2>
        <ul>
          <li>No fake before/after photos, ever.</li>
          <li>No &quot;fair in 7 days&quot; or miracle claims.</li>
          <li>
            Gentle, realistic routines you can actually stick to — with an
            honest timeline for results.
          </li>
          <li>Honest notes on what a product or ingredient can and cannot do.</li>
          <li>
            Clear sources for health claims, and corrections when we get
            something wrong.
          </li>
        </ul>

        <h2>Corrections and contact</h2>
        <p>
          We are not doctors and this site is not medical advice — it is
          general information to help you build a calm, consistent routine.
          For persistent skin or scalp problems, please see a dermatologist.
        </p>
        <p>
          Spotted an error, a broken link or a chart that could be clearer?
          Email us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use our{" "}
          <Link href="/contact">contact page</Link>. We read everything and
          update guides when something needs fixing.
        </p>
        <p>
          Start with our most-loved guide:{" "}
          <Link href="/blog/skincare-routine-order">
            Skincare Routine Order: The Correct Steps
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
