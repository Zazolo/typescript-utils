import assert from "node:assert/strict";
import test from "node:test";

import { StringUtils } from "./string.utils.js";

test("StringUtils.isEmpty and isNotEmpty detect empty values", () => {
  assert.equal(StringUtils.isEmpty(""), true);
  assert.equal(StringUtils.isEmpty(null), true);
  assert.equal(StringUtils.isNotEmpty("abc"), true);
});

test("StringUtils.isBlank and isNotBlank detect blank content", () => {
  assert.equal(StringUtils.isBlank("   "), true);
  assert.equal(StringUtils.isBlank(undefined), true);
  assert.equal(StringUtils.isNotBlank("abc"), true);
});

test("StringUtils.defaultString returns fallback when value is nullish", () => {
  assert.equal(StringUtils.defaultString(undefined, "fallback"), "fallback");
  assert.equal(StringUtils.defaultString("value", "fallback"), "value");
});

test("StringUtils.capitalize and uncapitalize transform the first character", () => {
  assert.equal(StringUtils.capitalize("typescript"), "Typescript");
  assert.equal(StringUtils.capitalize(""), "");
  assert.equal(StringUtils.uncapitalize("Typescript"), "typescript");
});

test("StringUtils.repeat repeats content and handles non-positive counts", () => {
  assert.equal(StringUtils.repeat("ab", 3), "ababab");
  assert.equal(StringUtils.repeat("ab", 0), "");
});

test("StringUtils.truncate shortens content with suffix handling", () => {
  assert.equal(StringUtils.truncate("typescript", 6), "typ...");
  assert.equal(StringUtils.truncate("short", 10), "short");
  assert.equal(StringUtils.truncate("typescript", 2, ".."), "..");
  assert.throws(() => StringUtils.truncate("typescript", -1), RangeError);
});
