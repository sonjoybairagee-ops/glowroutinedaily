"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { MoonIcon, SunIcon } from "@/components/icons";
import type { RoutineSteps } from "@/lib/routine-steps";
import { currentStreak, dateKey } from "@/lib/streak";
import { trackEvent } from "@/lib/track";

type Tab = "morning" | "night";

interface SavedState {
  date: string;
  morning: number[];
  night: number[];
}

function readHistory(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

function writeHistory(key: string, dates: string[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(dates));
  } catch {
    // Ignore storage quota / private mode errors.
  }
}

export default function RoutineChecklist({
  slug,
  steps,
}: {
  slug: string;
  steps: RoutineSteps;
}) {
  const storageKey = `skin-chart-checklist:${slug}`;
  const streakKey = `skin-chart-streak:${slug}`;
  // Always start on "morning" so server HTML and the first client render
  // match; the time-based default is applied after mount below.
  const [tab, setTab] = useState<Tab>("morning");
  const [done, setDone] = useState<{ morning: number[]; night: number[] }>({
    morning: [],
    night: [],
  });
  const [history, setHistory] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Pick the tab that matches the visitor's local time — after mount only,
  // to avoid a hydration mismatch.
  useEffect(() => {
    if (new Date().getHours() >= 17) setTab("night");
  }, []);

  // Load today's ticks (older dates are ignored = reset) plus the streak
  // history from localStorage.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const saved = JSON.parse(raw) as SavedState;
        if (saved.date === dateKey()) {
          setDone({ morning: saved.morning ?? [], night: saved.night ?? [] });
        }
      }
    } catch {
      // localStorage unavailable (private mode etc.) — checklist still works.
    }
    setHistory(readHistory(streakKey));
    setLoaded(true);
  }, [storageKey, streakKey]);

  // Save on every change, stamped with today's date.
  useEffect(() => {
    if (!loaded) return;
    try {
      const state: SavedState = { date: dateKey(), ...done };
      window.localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // Ignore storage errors.
    }
  }, [done, loaded, storageKey]);

  const total = steps.morning.length + steps.night.length;
  const doneCount = done.morning.length + done.night.length;
  const percent = total ? Math.round((doneCount / total) * 100) : 0;
  const completionTracked = useRef(false);
  const today = dateKey();
  const streak = currentStreak(history, today);

  // Track "all steps ticked" once per visit and record today for the streak.
  useEffect(() => {
    if (!loaded || total === 0 || doneCount !== total) return;

    if (!completionTracked.current) {
      completionTracked.current = true;
      trackEvent("checklist_done", { slug });
    }

    setHistory((prev) => {
      if (prev.includes(today)) return prev;
      const next = [...prev, today].sort();
      writeHistory(streakKey, next);
      return next;
    });
  }, [doneCount, loaded, slug, streakKey, today, total]);

  const tabSteps = useMemo(() => steps[tab], [steps, tab]);
  const tabDoneCount = done[tab].length;
  const tabTotal = tabSteps.length;
  const tabLabel = tab === "morning" ? "Morning" : "Night";

  function toggle(index: number) {
    setDone((prev) => {
      const list = prev[tab];
      const next = list.includes(index)
        ? list.filter((i) => i !== index)
        : [...list, index];
      return { ...prev, [tab]: next };
    });
  }

  function resetToday() {
    setDone({ morning: [], night: [] });
    completionTracked.current = false;
    setHistory((prev) => {
      if (!prev.includes(today)) return prev;
      const next = prev.filter((date) => date !== today);
      writeHistory(streakKey, next);
      return next;
    });
  }

  return (
    <section
      aria-label="Daily routine checklist"
      className="mt-12 rounded-3xl border border-blush/40 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Today&apos;s routine checklist
          </h2>
          <p className="mt-1 text-sm font-medium text-ink/70" aria-live="polite">
            {tabDoneCount}/{tabTotal} {tabLabel} done · {doneCount}/{total} total today
            {doneCount === total && total > 0 ? " — glow complete!" : ""}
          </p>
        </div>
        <button
          type="button"
          onClick={resetToday}
          disabled={doneCount === 0}
          className="rounded-full border border-blush bg-white px-4 py-1.5 text-xs font-semibold text-ink/75 transition hover:border-rose/40 hover:text-rose disabled:cursor-not-allowed disabled:opacity-40"
        >
          Reset today
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span
          className="inline-flex items-center gap-1.5 rounded-full bg-blush/25 px-3 py-1 text-xs font-semibold text-ink/80"
          aria-label={`Current streak: ${streak} ${streak === 1 ? "day" : "days"}`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-3.5 w-3.5 text-rose"
          >
            <path d="M12 21c3.6 0 6.5-2.7 6.5-6.2 0-2.6-1.4-4.7-3.1-6.4-.8-.8-1.6-1.9-1.9-3.4-.1-.5-.7-.7-1-.3-.7.9-1.2 2.2-1.4 3.4-.1.7-.2 1.4-.6 1.3-.5-.1-.9-1-1-2.1 0-.5-.7-.7-1-.3C8 8.6 5.5 11 5.5 14.8 5.5 18.3 8.4 21 12 21Z" />
          </svg>
          {streak} {streak === 1 ? "day" : "days"} streak
        </span>
        <Link
          href="/checklist"
          className="text-xs font-semibold text-rose underline-offset-2 hover:underline"
        >
          Open the full checklist →
        </Link>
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
      <div
        className="mt-6 grid grid-cols-2 gap-2"
        role="tablist"
        aria-label="Routine time"
      >
        {(
          [
            { id: "morning", label: "Morning", Icon: SunIcon },
            { id: "night", label: "Night", Icon: MoonIcon },
          ] as { id: Tab; label: string; Icon: typeof SunIcon }[]
        ).map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
              tab === id
                ? "bg-rose text-white shadow-sm"
                : "bg-blush/25 text-ink/75 hover:bg-blush/40"
            }`}
          >
            <Icon className="h-4 w-4" />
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
        morning. Your streak counts days when every step was ticked. No
        account, nothing leaves your browser.
      </p>
    </section>
  );
}
