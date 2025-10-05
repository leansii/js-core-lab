import { describe, it, expect } from 'vitest';
import { bindContext } from './bindContext';

describe('bindContext', () => {
  it('should bind the context to a function', () => {
    const context = { value: 42 };
    const getValue = function() { return this.value; };
    const boundGetValue = bindContext(getValue, context);
    expect(boundGetValue()).toBe(42);
  });

  it('should pass arguments to the original function', () => {
    const context = { prefix: 'Result:' };
    const format = function(a: number, b: number) { return `${this.prefix} ${a + b}`; };
    const boundFormat = bindContext(format, context);
    expect(boundFormat(5, 10)).toBe('Result: 15');
  });

  it('should work with functions that do not use `this`', () => {
    const add = (a: number, b: number) => a + b;
    const boundAdd = bindContext(add, {});
    expect(boundAdd(3, 7)).toBe(10);
  });
});