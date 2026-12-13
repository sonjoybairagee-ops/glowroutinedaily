"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { INGREDIENTS, checkMix, ingredientById } from "@/lib/mix-checker";

const VERDICT_STYLES = {
  safe: "border-sage/60 bg-sage/15",
  separate: "border-blush bg-blush/20",
  alternate: "border-rose/50 bg-rose/10",
} as const;

function IngredientPicker({
  label,
  value,
  other,
  onChange,
}: {
  label: string;
  value: string;
  other: string;
  onChange: (id: string) => void;
}) {
  const selected = ingredientById(value);
  return (
    <div>
      <label
        htmlFor={`mix-${label}`}
        className="text-sm font-semibold uppercase tracking-wide text-ink/60"
      >
        {label}
      </label>
      <select
        id={`mix-${label}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-2xl border border-blush/60 bg-white px-4 py-3 text-base font-medium text-ink shadow-sm outline-none transition focus:border-rose focus:ring-2 focus:ring-rose/30"
      >
        {INGREDIENTS.map((ing) => (
          <option key={ing.id} value={ing.id} disabled={ing.id === other}>
            {ing.name}
          </option>
        ))}
      </select>
      {selected ? (
        <p className="mt-2 text-sm leading-relaxed text-ink/70">
          {selected.blurb}{" "}
          <span className="font-medium text-ink/85">Use: {selected.when}.</span>
        </p>
      ) : null}
    </div>
  );
}

export default function MixChecker() {
  const [a, setA] = useState("retinol");
  const [b, setB] = useState("vitamin-c");

  const result = useMemo(() => checkMix(a, b), [a, b]);
  const aName = ingredientById(a)?.name;
  const bName = ingredientById(b)?.name;

  return (
    <section
      aria-label="Ingredient compatibility checker"
      className="mt-8 rounded-3xl border border-blush/40 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-6 sm:grid-cols-[1fr_auto_1fr] sm:items-start">
        <IngredientPicker label="Ingredient 1" value={a} other={b} onChange={setA} />
        <div
          aria-hidden
          className="hidden pt-10 font-display text-2xl font-semibold text-rose sm:block"
        >
          +
        </div>
        <IngredientPicker label="Ingredient 2" value={b} other={a} onChange={setB} />
      </div>

      {result ? (
        <div
          aria-live="polite"
          className={`mt-8 rounded-2xl border px-5 py-5 ${VERDICT_STYLES[result.verdict]}`}
        >
          <p className="font-display text-xl font-semibold text-ink sm:text-2xl">
            {aName} + {bName}: {result.headline}
          </p>
          <p className="mt-2 leading-relaxed text-ink/80">{result.note}</p>
          <p className="mt-4 text-sm text-ink/75">
            Put it into a routine:{" "}
            <Link
              href={`/blog/${result.post.slug}`}
              className="font-medium text-rose underline underline-offset-3 hover:text-rose/80"
            >
              {result.post.title}
            </Link>
          </p>
        </div>
      ) : null}
    </section>
  );
}
