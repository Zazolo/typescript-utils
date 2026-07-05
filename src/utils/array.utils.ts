export class ArrayUtils {
  private constructor() {}

  /**
   * Checks whether an array is null, undefined, or empty.
   *
   * @example
   * ArrayUtils.isEmpty([]);
   * // true
   */
  public static isEmpty<T>(value: readonly T[] | null | undefined): boolean {
    return value == null || value.length === 0;
  }

  /**
   * Checks whether an array contains at least one item.
   *
   * @example
   * ArrayUtils.isNotEmpty([1]);
   * // true
   */
  public static isNotEmpty<T>(value: readonly T[] | null | undefined): boolean {
    return !this.isEmpty(value);
  }

  /**
   * Removes null and undefined values from an array.
   *
   * @example
   * ArrayUtils.compact([1, null, 2, undefined]);
   * // [1, 2]
   */
  public static compact<T>(value: readonly (T | null | undefined)[]): T[] {
    return value.filter((item): item is T => item != null);
  }

  /**
   * Returns a new array with duplicate items removed.
   *
   * @example
   * ArrayUtils.unique([1, 1, 2, 3]);
   * // [1, 2, 3]
   */
  public static unique<T>(value: readonly T[]): T[] {
    return [...new Set(value)];
  }

  /**
   * Splits an array into fixed-size chunks.
   *
   * @example
   * ArrayUtils.chunk([1, 2, 3, 4], 2);
   * // [[1, 2], [3, 4]]
   */
  public static chunk<T>(value: readonly T[], size: number): T[][] {
    if (size <= 0) {
      throw new RangeError("size must be greater than zero.");
    }

    const chunks: T[][] = [];

    for (let index = 0; index < value.length; index += size) {
      chunks.push(value.slice(index, index + size));
    }

    return chunks;
  }

  /**
   * Flattens an array by one level.
   *
   * @example
   * ArrayUtils.flatten([1, [2, 3], 4]);
   * // [1, 2, 3, 4]
   */
  public static flatten<T>(value: readonly (T | readonly T[])[]): T[] {
    return value.flat() as T[];
  }

  /**
   * Moves an item from one index to another without mutating the source array.
   *
   * @example
   * ArrayUtils.move([1, 2, 3, 4], 1, 3);
   * // [1, 3, 4, 2]
   */
  public static move<T>(value: readonly T[], fromIndex: number, toIndex: number): T[] {
    if (!Number.isInteger(fromIndex) || !Number.isInteger(toIndex)) {
      throw new TypeError("fromIndex and toIndex must be integers.");
    }

    if (fromIndex < 0 || fromIndex >= value.length) {
      throw new RangeError("fromIndex is out of bounds.");
    }

    if (toIndex < 0 || toIndex >= value.length) {
      throw new RangeError("toIndex is out of bounds.");
    }

    if (fromIndex === toIndex) {
      return [...value];
    }

    const result = [...value];
    const [item] = result.splice(fromIndex, 1);
    if (item === undefined) {
      throw new RangeError("fromIndex is out of bounds.");
    }

    result.splice(toIndex, 0, item);
    return result;
  }

  /**
   * Groups items into an object using the selected key.
   *
   * @example
   * ArrayUtils.groupBy([{ kind: "fruit" }], (item) => item.kind);
   * // { fruit: [{ kind: "fruit" }] }
   */
  public static groupBy<T, K extends PropertyKey>(
    value: readonly T[],
    keySelector: (item: T) => K
  ): Record<K, T[]> {
    return value.reduce(
      (groups, item) => {
        const key = keySelector(item);
        groups[key] ??= [];
        groups[key].push(item);
        return groups;
      },
      {} as Record<K, T[]>
    );
  }
}
