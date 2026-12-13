"use client";

import { useEffect, useMemo, useState } from "react";
import type { RoutineSteps } from "@/lib/routine-steps";

type Tab = "morning" | "night";

/** Local date key, e.g. "2026-12-14" — checklist auto-resets each day. */
function todayKey(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

interface SavedState {
  date: string;
  morning: number[];
  night: number[];
}

export default function RoutineChecklist({
  slug,
  steps,
}: {
  slug: string;
  steps: RoutineSteps;
}) {
  const storageKey = `skin-chart-checklist:${slug}`;
  const [tab, setTab] = useState<Tab>(() =>
    new Date().getHours() >= 17 ? "night" : "morning",
  );
  const [done, setDone] = useState<{ morning: number[]; night: number[] }>({
    morning: [],
    night: [],
  });
  const [loaded, setLoaded] = useState(false);

  // Load today's ticks from localStorage (older dates are ignored = reset).
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const saved = JSON.parse(raw) as SavedState;
        if (saved.date === todayKey()) {
          setDone({ morning: saved.morning ?? [], night: saved.night ?? [] });
        }
      }
    } catch {
      // localStorage unavailable (private mode etc.) — checklist still works.
    }
    setLoaded(true);
  }, [storageKey]);

  // Save on every change, stamped with today's date.
  useEffect(() => {
    if (!loaded) return;
    try {
      const state: SavedState = { date: todayKey(), ...done };
      window.localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // Ignore storage errors.
    }
  }, [done, loaded, storageKey]);

  const total = steps.morning.length + steps.night.length;
  const doneCount = done.morning.length + done.night.length;
  const percent = total ? Math.round((doneCount / total) * 100) : 0;

  const tabSteps = useMemo(() => steps[tab], [steps, tab]);

  function toggle(index: number) {
    setDone((prev) => {
      const list = prev[tab];
      const next = list.includes(index)
        ? list.filter((i) => i !== index)
        : [...list, index];
      return { ...prev, [tab]: next };
    });
  }

  return (
    <section
      aria-label="Daily routine checklist"
      className="mt-12 rounded-3xl border border-blush/40 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-2xl font-semibold text-ink">
          ✅ Today&apos;s routine checklist
        </h2>
        <p className="text-sm font-medium text-ink/70" aria-live="polite">
          {doneCount}/{total} done today
          {doneCount === total && total > 0 ? " — glow complete! 🌸" : ""}
        </p>
      </div>

      {/* Progress bar */}
      <div
        role="progressbar"
        aria-valuenow={doneCount}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label="Routine progress today"
        className="mt-4 h-3 overflow-hidden rounded-full bg-blush/30"
      >
        <div
          className="h-full rounded-full bg-sage transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Morning / Night tabs */}
      <div className="mt-6 grid grid-cols-2 gap-2" role="tablist" aria-label="Routine time">
        {(
          [
            { id: "morning", label: "☀️ Morning" },
            { id: "night", label: "🌙 Night" },
          ] as { id: Tab; label: string }[]
        ).map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
              tab === id
                ? "bg-rose text-white shadow-sm"
                : "bg-blush/25 text-ink/75 hover:bg-blush/40"
            }`}
          >
            {label} ({done[id].length}/{steps[id].length})
          </button>
        ))}
      </div>

      <ul className="mt-5 space-y-2">
        {tabSteps.map((step, index) => {
          const checked = done[tab].includes(index);
          return (
            <li key={`${tab}-${index}-${step}`}>
              <label
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 transition ${
                  checked
                    ? "border-sage/50 bg-sage/10"
                    : "border-blush/40 bg-cream/60 hover:border-blush"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggle(index)}
                  className="h-5 w-5 shrink-0 cursor-pointer accent-[#5f7a4e]"
                />
                <span
                  className={
                    checked
                      ? "text-ink/55 line-through decoration-sage"
                      : "text-ink/85"
                  }
                >
                  {step}
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 text-xs leading-relaxed text-ink/55">
        Ticks are saved on this device for today only and reset tomorrow
        morning. No account, nothing leaves your browser.
      </p>
    </section>
  );
}
