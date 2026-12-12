import type { FaqItem } from "@/lib/posts";

export default function Faq({ items }: { items: FaqItem[] }) {
  if (!items.length) return null;
  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl font-semibold text-ink">
        Frequently asked questions
      </h2>
      <div className="mt-4 space-y-3">
        {items.map((item) => (
          <details
            key={item.question}
            className="rounded-2xl border border-blush/40 bg-white px-5 py-4"
          >
            <summary className="cursor-pointer font-medium text-ink">
              {item.question}
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
