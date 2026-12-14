import test from "node:test";
import assert from "node:assert/strict";
import {
  getRoutineSteps,
  stepsFromContent,
} from "../src/lib/routine-steps.ts";

const TABLE = `| Step | Morning | Night |
| --- | --- | --- |
| Cleanse | Gentle cleanser | Cream cleanser |
| Treat | Vitamin C serum | Retinol |
| Protect | Sunscreen | Moisturizer |`;

test("parses the morning and night columns of a routine table", () => {
  assert.deepEqual(stepsFromContent(TABLE), {
    morning: ["Gentle cleanser", "Vitamin C serum", "Sunscreen"],
    night: ["Cream cleanser", "Retinol", "Moisturizer"],
  });
});

test("cleans markdown links and bold from table cells", () => {
  const content = `| Step | Morning | Night |
| --- | --- | --- |
| Cleanse | [Gel cleanser](/blog/x) | **Cream cleanser** |
| Treat | *Serum* | \`Retinol\` |`;
  assert.deepEqual(stepsFromContent(content), {
    morning: ["Gel cleanser", "Serum"],
    night: ["Cream cleanser", "Retinol"],
  });
});

test("skips empty, dash and sleep placeholders", () => {
  const content = `| Step | Morning | Night |
| --- | --- | --- |
| Cleanse | Cleanser | Cleanser |
| Treat | Serum | Serum |
| Sleep | — | (sleep) |`;
  assert.deepEqual(stepsFromContent(content), {
    morning: ["Cleanser", "Serum"],
    night: ["Cleanser", "Serum"],
  });
});

test("returns null when there is no morning/night table", () => {
  assert.equal(stepsFromContent("Just a paragraph, no table."), null);
  assert.equal(
    stepsFromContent("| Step | AM | PM |\n| --- | --- | --- |\n| Cleanse | A | B |"),
    null,
  );
});

test("falls back to category defaults for hair care", () => {
  const steps = getRoutineSteps("hair-care", "No table in this post.");
  assert.ok(steps.morning.some((step) => /Detangle|Brush/i.test(step)));
  assert.ok(steps.night.some((step) => /Scalp massage/i.test(step)));
});

test("unknown categories fall back to the skincare default", () => {
  const steps = getRoutineSteps("not-a-category", "");
  assert.ok(steps.morning.some((step) => /Sunscreen/i.test(step)));
  assert.ok(steps.night.length >= 2);
});
