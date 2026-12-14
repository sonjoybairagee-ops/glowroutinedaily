/**
 * Local-date helpers for the daily checklist streak.
 *
 * Dates are plain local `YYYY-MM-DD` keys (never UTC) so a tick made late at
 * night keeps counting as "today" in the visitor's own timezone.
 */

export function dateKey(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/**
 * Number of consecutive completed days ending today — or ending yesterday if
 * today has not been completed yet, so the streak does not look broken until
 * the day is actually missed.
 */
export function currentStreak(dates: string[], today = dateKey()): number {
  if (!dates.length) return 0;
  const done = new Set(dates);
  const cursor = new Date(`${today}T00:00:00`);

  if (Number.isNaN(cursor.getTime())) return 0;

  if (!done.has(today)) {
    cursor.setDate(cursor.getDate() - 1);
    if (!done.has(dateKey(cursor))) return 0;
  }

  let streak = 0;
  while (done.has(dateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
