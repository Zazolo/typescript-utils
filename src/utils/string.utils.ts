export class StringUtils {
  private constructor() {}

  /**
   * Checks whether a string is null, undefined, or empty.
   *
   * @example
   * StringUtils.isEmpty("");
   * // true
   */
  public static isEmpty(value: string | null | undefined): boolean {
    return value == null || value.length === 0;
  }

  /**
   * Checks whether a string contains at least one character.
   *
   * @example
   * StringUtils.isNotEmpty("abc");
   * // true
   */
  public static isNotEmpty(value: string | null | undefined): boolean {
    return !this.isEmpty(value);
  }

  /**
   * Checks whether a string is null, undefined, empty, or whitespace only.
   *
   * @example
   * StringUtils.isBlank("   ");
   * // true
   */
  public static isBlank(value: string | null | undefined): boolean {
    return value == null || value.trim().length === 0;
  }

  /**
   * Checks whether a string contains non-whitespace characters.
   *
   * @example
   * StringUtils.isNotBlank("hello");
   * // true
   */
  public static isNotBlank(value: string | null | undefined): boolean {
    return !this.isBlank(value);
  }

  /**
   * Returns the provided string or a default value when the input is nullish.
   *
   * @example
   * StringUtils.defaultString(undefined, "fallback");
   * // "fallback"
   */
  public static defaultString(value: string | null | undefined, defaultValue = ""): string {
    return value ?? defaultValue;
  }

  /**
   * Uppercases the first character of a string.
   *
   * @example
   * StringUtils.capitalize("typescript");
   * // "Typescript"
   */
  public static capitalize(value: string | null | undefined): string {
    if (value == null || value.length === 0) {
      return "";
    }

    return `${value.charAt(0).toUpperCase()}${value.slice(1)}`;
  }

  /**
   * Lowercases the first character of a string.
   *
   * @example
   * StringUtils.uncapitalize("Typescript");
   * // "typescript"
   */
  public static uncapitalize(value: string | null | undefined): string {
    if (value == null || value.length === 0) {
      return "";
    }

    return `${value.charAt(0).toLowerCase()}${value.slice(1)}`;
  }

  /**
   * Repeats a string a given number of times.
   *
   * @example
   * StringUtils.repeat("ab", 3);
   * // "ababab"
   */
  public static repeat(value: string, times: number): string {
    if (times <= 0) {
      return "";
    }

    return value.repeat(times);
  }

  /**
   * Truncates a string to a maximum length using an optional suffix.
   *
   * @example
   * StringUtils.truncate("typescript", 6);
   * // "typ..."
   */
  public static truncate(value: string, maxLength: number, suffix = "..."): string {
    if (maxLength < 0) {
      throw new RangeError("maxLength must be greater than or equal to zero.");
    }

    if (value.length <= maxLength) {
      return value;
    }

    if (suffix.length >= maxLength) {
      return suffix.slice(0, maxLength);
    }

    return `${value.slice(0, maxLength - suffix.length)}${suffix}`;
  }
}
