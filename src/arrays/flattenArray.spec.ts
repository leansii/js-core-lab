import { describe, it, expect } from 'vitest';
import { flattenArray } from './flattenArray';

describe('flattenArray', () => {
  it('should flatten a nested array', () => {
    const arr = [1, [2, [3, 4]], 5];
    expect(flattenArray(arr)).toEqual([1, 2, 3, 4, 5]);
  });

  it('should handle an already flat array', () => {
    const arr = [1, 2, 3];
    expect(flattenArray(arr)).toEqual([1, 2, 3]);
  });

  it('should handle empty arrays and nested empty arrays', () => {
    const arr = [[], [1, []], [], [2, 3]];
    expect(flattenArray(arr)).toEqual([1, 2, 3]);
  });

  it('should handle various data types', () => {
    const arr = [1, ['a', [true, null]], undefined];
    expect(flattenArray(arr)).toEqual([1, 'a', true, null, undefined]);
  });

  it('should not mutate the original array', () => {
    const originalArr = [1, [2, 3]];
    flattenArray(originalArr);
    expect(originalArr).toEqual([1, [2, 3]]);
  });
});
