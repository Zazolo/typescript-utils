import assert from "node:assert/strict";
import test from "node:test";

import { NumberUtils } from "./number.utils.js";

test("NumberUtils.isNumber accepts finite numbers only", () => {
  assert.equal(NumberUtils.isNumber(42), true);
  assert.equal(NumberUtils.isNumber(Number.NaN), false);
  assert.equal(NumberUtils.isNumber("42"), false);
});

test("NumberUtils.toNumber parses numeric strings and falls back when invalid", () => {
  assert.equal(NumberUtils.toNumber("42"), 42);
  assert.equal(NumberUtils.toNumber("x", 10), 10);
  assert.equal(NumberUtils.toNumber(undefined, 5), 5);
});

test("NumberUtils.clamp keeps a value inside a range", () => {
  assert.equal(NumberUtils.clamp(20, 0, 10), 10);
  assert.equal(NumberUtils.clamp(-5, 0, 10), 0);
  assert.equal(NumberUtils.clamp(5, 0, 10), 5);
  assert.throws(() => NumberUtils.clamp(5, 10, 0), RangeError);
});

test("NumberUtils.sum and average aggregate number arrays", () => {
  assert.equal(NumberUtils.sum([1, 2, 3, 4]), 10);
  assert.equal(NumberUtils.average([2, 4, 6]), 4);
  assert.equal(NumberUtils.average([]), 0);
});

test("NumberUtils.isBetween supports inclusive and exclusive checks", () => {
  assert.equal(NumberUtils.isBetween(5, 1, 10), true);
  assert.equal(NumberUtils.isBetween(1, 1, 10, false), false);
  assert.throws(() => NumberUtils.isBetween(5, 10, 1), RangeError);
});
