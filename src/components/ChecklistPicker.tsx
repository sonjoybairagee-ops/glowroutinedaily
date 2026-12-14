"use client";

import { useEffect, useState } from "react";
import RoutineChecklist from "@/components/RoutineChecklist";
import type { RoutineSteps } from "@/lib/routine-steps";

interface RoutineOption {
  slug: string;
  title: string;
  category: string;
  steps: RoutineSteps;
}

const LAST_KEY = "skin-chart-checklist:last";

export default function ChecklistPicker({
  routines,
}: {
  routines: RoutineOption[];
}) {
  const [slug, setSlug] = useState(routines[0]?.slug ?? "");

  // Restore the last routine the visitor used (after mount, no hydration
  // mismatch) or honour a ?routine=slug deep link.
  useEffect(() => {
    let next = "";
    try {
      next = window.localStorage.getItem(LAST_KEY) ?? "";
    } catch {
      // Ignore storage errors.
    }
    const fromUrl = new URLSearchParams(window.location.search).get("routine");
    const candidate = fromUrl || next;
    if (candidate && routines.some((routine) => routine.slug === candidate)) {
      setSlug(candidate);
    }
  }, [routines]);

  useEffect(() => {
    if (!slug) return;
    try {
      window.localStorage.setItem(LAST_KEY, slug);
    } catch {
      // Ignore storage errors.
    }
  }, [slug]);

  const active =
    routines.find((routine) => routine.slug === slug) ?? routines[0];

  if (!active) {
    return (
      <p className="rounded-3xl border border-dashed border-blush bg-white/60 px-6 py-10 text-center text-ink/70">
        No routines are available yet — check back soon.
      </p>
    );
  }

  return (
    <div>
      <label
        htmlFor="checklist-routine"
        className="block text-sm font-semibold uppercase tracking-wide text-ink/60"
      >
        Choose a routine
      </label>
      <select
        id="checklist-routine"
        value={active.slug}
        onChange={(event) => setSlug(event.target.value)}
        className="mt-2 w-full rounded-2xl border border-blush/60 bg-white px-4 py-3 text-base font-medium text-ink shadow-sm outline-none transition focus:border-rose focus:ring-2 focus:ring-rose/30"
      >
        {routines.map((routine) => (
          <option key={routine.slug} value={routine.slug}>
            {routine.title}
          </option>
        ))}
      </select>

      <RoutineChecklist
        key={active.slug}
        slug={active.slug}
        steps={active.steps}
      />
    </div>
  );
}
