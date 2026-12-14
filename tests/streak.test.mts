import test from "node:test";
import assert from "node:assert/strict";
import { currentStreak } from "../src/lib/streak.ts";

const TODAY = "2026-12-14";

test("counts consecutive days ending today", () => {
  assert.equal(
    currentStreak(["2026-12-12", "2026-12-13", "2026-12-14"], TODAY),
    3,
  );
});

test("keeps yesterday's streak alive until today is missed", () => {
  assert.equal(currentStreak(["2026-12-12", "2026-12-13"], TODAY), 2);
});

test("a missed day resets the streak", () => {
  assert.equal(currentStreak(["2026-12-12", "2026-12-14"], TODAY), 1);
});

test("an old streak is not counted", () => {
  assert.equal(currentStreak(["2026-12-01", "2026-12-02"], TODAY), 0);
});

test("empty history is zero", () => {
  assert.equal(currentStreak([], TODAY), 0);
});
