"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { INGREDIENTS, checkMix, ingredientById } from "@/lib/mix-checker";

const VERDICT_STYLES = {
  safe: "border-sage/60 bg-sage/15",
  separate: "border-blush bg-blush/20",
  alternate: "border-rose/50 bg-rose/10",
} as const;

const DEFAULT_A = "retinol";
const DEFAULT_B = "vitamin-c";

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
  const id = `mix-${label.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <div>
      <label
        htmlFor={id}
        className="text-sm font-semibold uppercase tracking-wide text-ink/60"
      >
        {label}
      </label>
      <select
        id={id}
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
  const [a, setA] = useState(DEFAULT_A);
  const [b, setB] = useState(DEFAULT_B);
  const [hydrated, setHydrated] = useState(false);
  const [copied, setCopied] = useState<"link" | "share" | null>(null);

  const result = useMemo(() => checkMix(a, b), [a, b]);
  const aName = ingredientById(a)?.name;
  const bName = ingredientById(b)?.name;

  // Read ?a=retinol&b=vitamin-c after mount so the server HTML stays stable.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const nextA = params.get("a") ?? "";
    const nextB = params.get("b") ?? "";
    if (
      nextA &&
      nextB &&
      nextA !== nextB &&
      ingredientById(nextA) &&
      ingredientById(nextB)
    ) {
      setA(nextA);
      setB(nextB);
    }
    setHydrated(true);
  }, []);

  // Keep the URL shareable as the visitor changes the pickers.
  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("a") === a && params.get("b") === b) return;
    params.set("a", a);
    params.set("b", b);
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}?${params.toString()}${window.location.hash}`,
    );
  }, [a, b, hydrated]);

  function resultUrl() {
    if (typeof window === "undefined") return "";
    const params = new URLSearchParams({ a, b });
    return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
  }

  async function copyLink(kind: "link" | "share") {
    try {
      await navigator.clipboard.writeText(resultUrl());
      setCopied(kind);
      setTimeout(() => setCopied(null), 2200);
    } catch {
      setCopied(null);
    }
  }

  async function shareResult() {
    const url = resultUrl();
    const text = result
      ? `${aName} + ${bName}: ${result.headline}. ${result.note}`
      : "Check whether two skincare ingredients can be used together.";
    const shareData = {
      title: "Can I mix these? — Skincare Ingredient Checker",
      text,
      url,
    };

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        // The visitor cancelled the share sheet — don't fall back to copying.
        if ((error as Error)?.name === "AbortError") return;
      }
    }
    await copyLink("share");
  }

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
      ) : (
        <p aria-live="polite" className="mt-8 text-sm text-ink/70">
          Pick two different ingredients to see whether they can be layered.
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => copyLink("link")}
          className="rounded-full border border-blush bg-white px-4 py-2 text-xs font-semibold text-ink transition hover:bg-blush/20"
        >
          {copied === "link" ? "Link copied" : "Copy link"}
        </button>
        <button
          type="button"
          onClick={shareResult}
          className="rounded-full border border-blush bg-white px-4 py-2 text-xs font-semibold text-ink transition hover:bg-blush/20"
        >
          {copied === "share" ? "Link copied" : "Share result"}
        </button>
        <span className="text-xs text-ink/50">
          The link opens this exact pair.
        </span>
      </div>
    </section>
  );
}
