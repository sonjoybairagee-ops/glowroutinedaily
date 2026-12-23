import type { FaqItem } from "@/lib/format";

/** FAQPage JSON-LD for hub pages; returns null when there are no questions. */
export function faqJsonLd(items: FaqItem[] | undefined) {
  if (!items?.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
