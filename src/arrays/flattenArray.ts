export type NestedArray<T> = Array<T | NestedArray<T>>;

/**
 * @topic Arrays
 * @difficulty easy
 *
 * @description
 * Write a function that flattens a nested array of any depth into a single-level array.
 * The solution should not mutate the original array.
 */
export function flattenArray<T>(arr: NestedArray<T>): T[] {
  let result: T[] = [];

  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...flattenArray(item));
    } else {
      result.push(item);
    }
  }

  return result;
}
