import assert from "node:assert/strict";
import test from "node:test";

import { ArrayUtils } from "./array.utils.js";

test("ArrayUtils.isEmpty and isNotEmpty detect array content", () => {
  assert.equal(ArrayUtils.isEmpty([]), true);
  assert.equal(ArrayUtils.isEmpty(null), true);
  assert.equal(ArrayUtils.isNotEmpty([1]), true);
});

test("ArrayUtils.compact removes nullish items", () => {
  assert.deepEqual(ArrayUtils.compact([1, null, 2, undefined, 3]), [1, 2, 3]);
});

test("ArrayUtils.unique returns distinct values", () => {
  assert.deepEqual(ArrayUtils.unique([1, 1, 2, 3]), [1, 2, 3]);
});

test("ArrayUtils.chunk splits arrays in fixed-size groups", () => {
  assert.deepEqual(ArrayUtils.chunk([1, 2, 3, 4], 2), [[1, 2], [3, 4]]);
  assert.throws(() => ArrayUtils.chunk([1, 2], 0), RangeError);
});

test("ArrayUtils.flatten merges one level of nesting", () => {
  assert.deepEqual(ArrayUtils.flatten([1, [2, 3], 4]), [1, 2, 3, 4]);
});

test("ArrayUtils.move repositions an item without mutating the source array", () => {
  const source = [1, 2, 3, 4];

  assert.deepEqual(ArrayUtils.move(source, 1, 3), [1, 3, 4, 2]);
  assert.deepEqual(ArrayUtils.move(source, 2, 2), [1, 2, 3, 4]);
  assert.deepEqual(source, [1, 2, 3, 4]);
  assert.throws(() => ArrayUtils.move(source, -1, 2), RangeError);
  assert.throws(() => ArrayUtils.move(source, 1.5, 2), TypeError);
});

test("ArrayUtils.groupBy groups items by a selected key", () => {
  assert.deepEqual(
    ArrayUtils.groupBy(
      [
        { kind: "fruit", name: "apple" },
        { kind: "fruit", name: "banana" },
        { kind: "vegetable", name: "carrot" }
      ],
      (item) => item.kind
    ),
    {
      fruit: [
        { kind: "fruit", name: "apple" },
        { kind: "fruit", name: "banana" }
      ],
      vegetable: [{ kind: "vegetable", name: "carrot" }]
    }
  );
});
