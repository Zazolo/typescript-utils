import assert from "node:assert/strict";
import test from "node:test";

import { ObjectUtils } from "./object.utils.js";

test("ObjectUtils.isObject detects non-null objects", () => {
  assert.equal(ObjectUtils.isObject({}), true);
  assert.equal(ObjectUtils.isObject([]), true);
  assert.equal(ObjectUtils.isObject(null), false);
});

test("ObjectUtils.isEmpty supports objects, arrays, strings, maps and sets", () => {
  assert.equal(ObjectUtils.isEmpty({}), true);
  assert.equal(ObjectUtils.isEmpty([]), true);
  assert.equal(ObjectUtils.isEmpty(""), true);
  assert.equal(ObjectUtils.isEmpty(new Map()), true);
  assert.equal(ObjectUtils.isEmpty(new Set([1])), false);
  assert.equal(ObjectUtils.isEmpty(10), false);
});

test("ObjectUtils.hasOwn checks for direct properties only", () => {
  const value = Object.create({ inherited: true }) as { own?: boolean; inherited?: boolean };
  value.own = true;

  assert.equal(ObjectUtils.hasOwn(value, "own"), true);
  assert.equal(ObjectUtils.hasOwn(value, "inherited"), false);
});

test("ObjectUtils.defaultIfNull returns fallback only for nullish values", () => {
  assert.equal(ObjectUtils.defaultIfNull(undefined, "fallback"), "fallback");
  assert.equal(ObjectUtils.defaultIfNull("value", "fallback"), "value");
});

test("ObjectUtils.pick and omit project object properties", () => {
  const value = { id: 1, name: "Ana", active: true };

  assert.deepEqual(ObjectUtils.pick(value, ["name", "active"]), { name: "Ana", active: true });
  assert.deepEqual(ObjectUtils.omit(value, ["id"]), { name: "Ana", active: true });
});
