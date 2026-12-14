"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import PillarIcon from "@/components/PillarIcon";
import PostCard from "@/components/PostCard";
import type { PostMeta } from "@/lib/format";
import { trackEvent } from "@/lib/track";

interface Option {
  id: string;
  label: string;
  sublabel?: string;
  keywords: string[];
}

const FOCUS_OPTIONS: (Option & { category: string })[] = [
  {
    id: "skincare-routine",
    category: "skincare-routine",
    label: "Daily Face Skincare",
    sublabel: "Morning & night steps by skin type",
    keywords: ["skincare", "routine"],
  },
  {
    id: "korean-skincare",
    category: "korean-skincare",
    label: "Korean Glass Skin",
    sublabel: "Gentle hydration & K-beauty layering",
    keywords: ["korean", "glass", "7-skin"],
  },
  {
    id: "skin-concerns",
    category: "skin-concerns",
    label: "Skin Concerns & Repair",
    sublabel: "Barrier repair, dark spots, dark circles, sensitivity",
    keywords: ["barrier", "dark", "sensitive", "dry"],
  },
  {
    id: "hair-care",
    category: "hair-care",
    label: "Hair Growth & Hair Care",
    sublabel: "Wash rhythm, scalp care, dry or curly hair",
    keywords: ["hair", "scalp", "curly"],
  },
  {
    id: "body-care-glow-up",
    category: "body-care-glow-up",
    label: "Body Care & Glow-Up",
    sublabel: "Shower routine, winter skin & 30-day checklists",
    keywords: ["body", "shower", "night", "30-day"],
  },
];

const DETAIL_OPTIONS: Record<string, Option[]> = {
  "skincare-routine": [
    { id: "oily", label: "Oily or shiny T-zone", keywords: ["oily", "niacinamide", "gel"] },
    { id: "dry", label: "Dry or tight skin", keywords: ["dry", "moisturizer", "hydrating"] },
    { id: "acne", label: "Acne-prone or clogged pores", keywords: ["acne", "bha", "breakout"] },
    { id: "beginner", label: "Beginner — I need the right order", keywords: ["order", "beginner", "steps"] },
  ],
  "korean-skincare": [
    { id: "k-beginner", label: "Total beginner to K-beauty", keywords: ["beginners", "double cleansing"] },
    { id: "k-glass", label: "Dewy glass skin glow", keywords: ["glass", "essence", "glow"] },
    { id: "k-7skin", label: "Extra hydration (7-skin method)", keywords: ["7-skin", "7 skin", "toner"] },
    { id: "k-oily-acne", label: "Oily or acne-prone K-beauty", keywords: ["oily", "acne"] },
  ],
  "skin-concerns": [
    { id: "barrier", label: "Stinging, flaking or damaged barrier", keywords: ["barrier", "ceramide", "repair"] },
    { id: "spots", label: "Dark spots or uneven tone", keywords: ["dark spots", "fade", "hyperpigmentation"] },
    { id: "circles", label: "Dark circles or tired eyes", keywords: ["dark circles", "eye"] },
    { id: "sensitive", label: "Sensitive or very dry at home", keywords: ["sensitive", "dry skin", "gentle"] },
  ],
  "hair-care": [
    { id: "h-weekly", label: "Simple weekly wash-day chart", keywords: ["at home", "weekly"] },
    { id: "h-growth", label: "Faster hair growth & thickness", keywords: ["growth", "faster"] },
    { id: "h-curly", label: "Curly or wavy hair", keywords: ["curly", "frizz"] },
    { id: "h-dry-scalp", label: "Dry hair or scalp buildup", keywords: ["dry hair", "scalp", "detox"] },
  ],
  "body-care-glow-up": [
    { id: "b-shower", label: "Aesthetic shower-to-moisturizer", keywords: ["shower", "aesthetic", "body care"] },
    { id: "b-night", label: "Calming night glow routine", keywords: ["night", "glowing"] },
    { id: "b-winter", label: "Winter dry body skin", keywords: ["winter", "dry"] },
    { id: "b-30day", label: "30-day glow-up checklist", keywords: ["30-day", "checklist"] },
  ],
};

const PACE_OPTIONS: Option[] = [
  {
    id: "minimal",
    label: "Keep it minimal (3–4 easy steps)",
    keywords: ["beginner", "simple", "order", "gentle"],
  },
  {
    id: "chart",
    label: "Give me a clear AM/PM or weekly chart",
    keywords: ["chart", "weekly", "routine", "checklist"],
  },
  {
    id: "targeted",
    label: "Targeted repair or treatment focus",
    keywords: ["repair", "fade", "detox", "growth", "acne"],
  },
];

export default function RoutineQuiz({ posts }: { posts: PostMeta[] }) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [focus, setFocus] = useState<string>("");
  const [detail, setDetail] = useState<Option | null>(null);
  const [pace, setPace] = useState<Option | null>(null);

  const recommendations = useMemo(() => {
    if (step !== 4 || !focus) return [];

    const detailKeywords = detail?.keywords ?? [];
    const paceKeywords = pace?.keywords ?? [];

    return [...posts]
      .map((post) => {
        let score = 0;
        if (post.category === focus) score += 10;

        const text = `${post.slug} ${post.title} ${post.description} ${post.keywords.join(" ")}`.toLowerCase();
        for (const kw of detailKeywords) {
          if (text.includes(kw.toLowerCase())) score += 5;
        }
        for (const kw of paceKeywords) {
          if (text.includes(kw.toLowerCase())) score += 2;
        }
        return { post, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((item) => item.post);
  }, [posts, step, focus, detail, pace]);

  function reset() {
    setStep(1);
    setFocus("");
    setDetail(null);
    setPace(null);
  }

  const progress = step === 4 ? 100 : Math.round(((step - 1) / 3) * 100);

  // Fires once each time the visitor reaches the results screen.
  useEffect(() => {
    if (step !== 4) return;
    trackEvent("quiz_complete", {
      focus,
      detail: detail?.id ?? "",
      pace: pace?.id ?? "",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  return (
    <div className="mt-8 rounded-3xl border border-blush/50 bg-white p-6 shadow-sm sm:p-8">
      {/* Progress bar */}
      <div className="flex items-center justify-between gap-4 text-xs font-semibold text-sage-deep">
        <span>{step === 4 ? "Your custom routine matches" : `Step ${step} of 3`}</span>
        <span>{progress}%</span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-cream">
        <div
          className="h-full rounded-full bg-rose transition-all duration-300"
          style={{ width: `${Math.max(12, progress)}%` }}
        />
      </div>

      {step === 1 ? (
        <div className="mt-6">
          <h2 className="font-display text-2xl font-semibold text-ink">
            What is your main focus today?
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {FOCUS_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setFocus(opt.category);
                  setStep(2);
                }}
                className="rounded-2xl border border-blush/50 bg-cream/40 p-4 text-left transition hover:border-rose hover:bg-blush/15"
              >
                <span className="flex items-center gap-2">
                  <PillarIcon
                    slug={opt.category}
                    className="h-5 w-5 shrink-0 text-sage-deep"
                  />
                  <span className="font-display text-base font-semibold text-ink">
                    {opt.label}
                  </span>
                </span>
                {opt.sublabel ? (
                  <span className="mt-1 block pl-7 text-xs text-ink/65">
                    {opt.sublabel}
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="mt-6">
          <h2 className="font-display text-2xl font-semibold text-ink">
            Which describes your goal best?
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {(DETAIL_OPTIONS[focus] ?? []).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setDetail(opt);
                  setStep(3);
                }}
                className="rounded-2xl border border-blush/50 bg-cream/40 p-4 text-left font-medium text-ink transition hover:border-rose hover:bg-blush/15"
              >
                {opt.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="mt-5 text-xs font-semibold text-ink/60 hover:text-rose"
          >
            ← Back
          </button>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="mt-6">
          <h2 className="font-display text-2xl font-semibold text-ink">
            How do you prefer to follow a routine?
          </h2>
          <div className="mt-5 grid gap-3">
            {PACE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setPace(opt);
                  setStep(4);
                }}
                className="rounded-2xl border border-blush/50 bg-cream/40 p-4 text-left font-medium text-ink transition hover:border-rose hover:bg-blush/15"
              >
                {opt.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStep(2)}
            className="mt-5 text-xs font-semibold text-ink/60 hover:text-rose"
          >
            ← Back
          </button>
        </div>
      ) : null}

      {step === 4 ? (
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold text-ink">
              Recommended for you
            </h2>
            <button
              type="button"
              onClick={reset}
              className="rounded-full border border-blush bg-white px-4 py-1.5 text-xs font-semibold text-rose transition hover:bg-blush/20"
            >
              ↺ Retake quiz
            </button>
          </div>
          <p className="mt-2 text-sm text-ink/70">
            Save your favorites with the heart button so you can find them
            anytime in{" "}
            <Link
              href="/saved"
              className="font-medium text-rose underline underline-offset-2"
            >
              Saved routines
            </Link>
            .
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recommendations.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
