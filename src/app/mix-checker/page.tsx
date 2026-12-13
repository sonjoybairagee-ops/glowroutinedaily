import type { Metadata } from "next";
import Link from "next/link";
import MixChecker from "@/components/MixChecker";
import Faq from "@/components/Faq";
import {
  POPULAR_COMBOS,
  checkMix,
  ingredientById,
} from "@/lib/mix-checker";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = "Can I Mix These? Skincare Ingredient Compatibility Checker";
const DESCRIPTION =
  "Can you use retinol and vitamin C together? Pick any two skincare ingredients — retinol, vitamin C, niacinamide, salicylic acid, benzoyl peroxide and more — and instantly see if they are safe together, better AM/PM, or best on alternate nights.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "can i mix retinol and vitamin c",
    "skincare ingredients not to mix",
    "ingredient compatibility checker",
    "can you mix niacinamide and vitamin c",
    "retinol and salicylic acid together",
    "skincare layering guide",
  ],
  alternates: { canonical: "/mix-checker" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/mix-checker`,
    images: [{ url: "/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-default.png"],
  },
  other: {
    "pinterest:description":
      "Can I mix these? Skincare ingredient compatibility checker — retinol + vitamin C, niacinamide + salicylic acid, benzoyl peroxide + retinol and more. See what is safe to layer, what to split AM/PM, and what to alternate. Save this layering guide. #skincaretips #retinol #vitaminc #skincareroutine",
  },
};

const FAQ_ITEMS = [
  {
    question: "Can I use retinol and vitamin C together?",
    answer:
      "Not in the same routine, for most people — layering them often causes stinging and peeling. Use vitamin C in the morning under sunscreen and retinol at night instead. You still get both benefits.",
  },
  {
    question: "Can I mix niacinamide and vitamin C?",
    answer:
      "Yes, with modern formulas this pairing is fine for most people and works well on dark spots. The old warning came from unstable formulas decades ago. If your skin flushes, simply split them AM and PM.",
  },
  {
    question: "What skincare ingredients should never be mixed?",
    answer:
      "Very few pairs are truly 'never' — the issue is usually irritation, not danger. The combinations to avoid layering are retinol with exfoliating acids (AHA/BHA), AHA with BHA, and benzoyl peroxide with vitamin C. Separate them by time of day or alternate nights.",
  },
  {
    question: "How many active ingredients should I use at once?",
    answer:
      "One strong active per routine is plenty for beginners — for example vitamin C in the morning and retinol or an exfoliant on alternate nights. Hydrating and barrier ingredients like hyaluronic acid, ceramides and niacinamide can join almost any routine.",
  },
  {
    question: "In what order do I layer my products?",
    answer:
      "Thinnest to thickest: cleanser, toner or essence, serum, moisturizer, then sunscreen in the morning. Our skincare routine order chart walks through every step.",
  },
];

export default function MixCheckerPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <p className="text-sm font-semibold uppercase tracking-wide text-rose">
        🧪 Ingredient checker
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
        Can I mix these?
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-ink/75">
        Retinol and vitamin C? Salicylic acid and niacinamide? Pick any two
        active ingredients and get a straight answer — safe to layer, better
        split morning/night, or best on alternate nights.
      </p>

      <MixChecker />

      <section className="prose mt-12">
        <h2>Popular combinations, answered</h2>
        <p>
          The pairs people ask about most. Tap the checker above for any other
          combination — and remember, &ldquo;separate&rdquo; does not mean
          &ldquo;never&rdquo;: it usually just means your skin will be happier
          with one in the morning and one at night.
        </p>
        <table>
          <thead>
            <tr>
              <th>Combination</th>
              <th>Verdict</th>
            </tr>
          </thead>
          <tbody>
            {POPULAR_COMBOS.map(({ a, b }) => {
              const result = checkMix(a, b);
              if (!result) return null;
              return (
                <tr key={`${a}-${b}`}>
                  <td>
                    {ingredientById(a)?.name} + {ingredientById(b)?.name}
                  </td>
                  <td>{result.headline}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <h2>The simple rules behind the checker</h2>
        <ul>
          <li>
            <strong>One strong active per routine.</strong> Retinol, AHA, BHA
            and benzoyl peroxide each count as the star of that routine.
          </li>
          <li>
            <strong>Hydrators and barrier helpers mix with almost
            everything.</strong> Hyaluronic acid, ceramides, peptides,
            niacinamide and vitamin E are the friendly ingredients.
          </li>
          <li>
            <strong>Vitamin C loves the morning</strong> (it supports your
            sunscreen), <strong>retinol owns the night</strong>, and
            exfoliants are a few nights a week — not every night.
          </li>
          <li>
            <strong>Introduce one new product at a time</strong> and patch
            test. If something stings, burns or flakes for more than a few
            minutes, your barrier is asking for a break.
          </li>
        </ul>
        <p>
          New to layering? Start with the{" "}
          <Link href="/blog/skincare-routine-order">
            skincare routine order chart
          </Link>{" "}
          or the{" "}
          <Link href="/blog/skincare-routine-for-beginners">
            3-product beginner routine
          </Link>
          , then add actives one at a time.
        </p>
      </section>

      <Faq items={FAQ_ITEMS} />

      <p className="mt-12 border-t border-blush/40 pt-5 text-xs leading-relaxed text-ink/55">
        Disclaimer: This checker is general information about common skincare
        ingredients, not medical advice, and individual products vary. Patch
        test new products, introduce one active at a time, avoid retinol if
        you are pregnant or planning pregnancy, and see a dermatologist for
        persistent skin problems. See our{" "}
        <Link href="/disclaimer" className="underline">
          full disclaimer
        </Link>
        .
      </p>
    </div>
  );
}
