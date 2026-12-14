import test from "node:test";
import assert from "node:assert/strict";
import {
  INGREDIENTS,
  checkMix,
  ingredientById,
} from "../src/lib/mix-checker.ts";

test("retinol + vitamin C should be split AM/PM", () => {
  const result = checkMix("retinol", "vitamin-c");
  assert.equal(result?.verdict, "separate");
  assert.match(result?.headline ?? "", /AM \/ PM/);
});

test("niacinamide + vitamin C is safe together", () => {
  assert.equal(checkMix("niacinamide", "vitamin-c")?.verdict, "safe");
});

test("retinol + salicylic acid should alternate nights", () => {
  assert.equal(checkMix("retinol", "salicylic-acid")?.verdict, "alternate");
});

test("pair order does not change the verdict", () => {
  const forward = checkMix("retinol", "glycolic-acid");
  const reverse = checkMix("glycolic-acid", "retinol");
  assert.equal(forward?.verdict, reverse?.verdict);
  assert.equal(forward?.note, reverse?.note);
});

test("unlisted gentle pairs default to safe", () => {
  const result = checkMix("hyaluronic-acid", "ceramides");
  assert.equal(result?.verdict, "safe");
  assert.ok(result?.note.includes("Hyaluronic Acid"));
});

test("invalid or identical ingredients return null", () => {
  assert.equal(checkMix("retinol", "retinol"), null);
  assert.equal(checkMix("retinol", "unobtanium"), null);
  assert.equal(checkMix("unobtanium", "retinol"), null);
});

test("every ingredient has a linked routine post", () => {
  for (const ingredient of INGREDIENTS) {
    assert.ok(ingredient.post.slug.length > 0, ingredient.id);
    assert.ok(ingredient.post.title.length > 0, ingredient.id);
  }
});

test("every popular combo resolves to a result", async () => {
  const { POPULAR_COMBOS } = await import("../src/lib/mix-checker.ts");
  for (const { a, b } of POPULAR_COMBOS) {
    assert.ok(ingredientById(a), `unknown ingredient ${a}`);
    assert.ok(ingredientById(b), `unknown ingredient ${b}`);
    assert.ok(checkMix(a, b), `${a} + ${b} should resolve`);
  }
});
