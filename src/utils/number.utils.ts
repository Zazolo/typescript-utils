export class NumberUtils {
  private constructor() {}

  /**
   * Checks whether a value is a finite number.
   *
   * @example
   * NumberUtils.isNumber(42);
   * // true
   */
  public static isNumber(value: unknown): value is number {
    return typeof value === "number" && Number.isFinite(value);
  }

  /**
   * Converts a value to a number or returns a fallback when conversion fails.
   *
   * @example
   * NumberUtils.toNumber("42");
   * // 42
   */
  public static toNumber(value: unknown, defaultValue = 0): number {
    if (this.isNumber(value)) {
      return value;
    }

    if (typeof value === "string" && value.trim() !== "") {
      const parsedValue = Number(value);
      return Number.isFinite(parsedValue) ? parsedValue : defaultValue;
    }

    return defaultValue;
  }

  /**
   * Restricts a number to a minimum and maximum boundary.
   *
   * @example
   * NumberUtils.clamp(20, 0, 10);
   * // 10
   */
  public static clamp(value: number, min: number, max: number): number {
    if (min > max) {
      throw new RangeError("min cannot be greater than max.");
    }

    return Math.min(Math.max(value, min), max);
  }

  /**
   * Sums all numbers in an array.
   *
   * @example
   * NumberUtils.sum([1, 2, 3]);
   * // 6
   */
  public static sum(values: readonly number[]): number {
    return values.reduce((total, value) => total + value, 0);
  }

  /**
   * Calculates the average of an array of numbers.
   *
   * @example
   * NumberUtils.average([2, 4, 6]);
   * // 4
   */
  public static average(values: readonly number[]): number {
    if (values.length === 0) {
      return 0;
    }

    return this.sum(values) / values.length;
  }

  /**
   * Checks whether a number falls between two boundaries.
   *
   * @example
   * NumberUtils.isBetween(5, 1, 10);
   * // true
   */
  public static isBetween(value: number, min: number, max: number, inclusive = true): boolean {
    if (min > max) {
      throw new RangeError("min cannot be greater than max.");
    }

    return inclusive ? value >= min && value <= max : value > min && value < max;
  }
}
