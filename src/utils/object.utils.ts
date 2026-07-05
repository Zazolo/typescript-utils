type PlainObject = Record<PropertyKey, unknown>;

export class ObjectUtils {
  private constructor() {}

  /**
   * Checks whether a value is a non-null object.
   *
   * @example
   * ObjectUtils.isObject({});
   * // true
   */
  public static isObject(value: unknown): value is PlainObject {
    return typeof value === "object" && value !== null;
  }

  /**
   * Checks whether a value should be considered empty.
   *
   * @example
   * ObjectUtils.isEmpty({});
   * // true
   */
  public static isEmpty(value: unknown): boolean {
    if (value == null) {
      return true;
    }

    if (Array.isArray(value) || typeof value === "string") {
      return value.length === 0;
    }

    if (value instanceof Map || value instanceof Set) {
      return value.size === 0;
    }

    if (!this.isObject(value)) {
      return false;
    }

    return Reflect.ownKeys(value).length === 0;
  }

  /**
   * Checks whether an object owns a property directly.
   *
   * @example
   * ObjectUtils.hasOwn({ id: 1 }, "id");
   * // true
   */
  public static hasOwn<T extends object>(
    value: T,
    property: PropertyKey
  ): property is keyof T {
    return Object.prototype.hasOwnProperty.call(value, property);
  }

  /**
   * Returns a fallback when the provided value is null or undefined.
   *
   * @example
   * ObjectUtils.defaultIfNull(undefined, "fallback");
   * // "fallback"
   */
  public static defaultIfNull<T>(value: T | null | undefined, defaultValue: T): T {
    return value ?? defaultValue;
  }

  /**
   * Creates a new object containing only the selected keys.
   *
   * @example
   * ObjectUtils.pick({ id: 1, name: "Ana" }, ["name"]);
   * // { name: "Ana" }
   */
  public static pick<T extends object, K extends keyof T>(value: T, keys: readonly K[]): Pick<T, K> {
    const result = {} as Pick<T, K>;

    for (const key of keys) {
      if (this.hasOwn(value, key)) {
        result[key] = value[key];
      }
    }

    return result;
  }

  /**
   * Creates a new object without the selected keys.
   *
   * @example
   * ObjectUtils.omit({ id: 1, name: "Ana" }, ["id"]);
   * // { name: "Ana" }
   */
  public static omit<T extends object, K extends keyof T>(value: T, keys: readonly K[]): Omit<T, K> {
    const result = { ...value };

    for (const key of keys) {
      delete result[key];
    }

    return result;
  }
}
