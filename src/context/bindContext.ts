/**
 * @topic Functions & this
 * @difficulty easy
 *
 * @description
 * Implement a `bindContext` utility that takes a function and a context object.
 * It should return a new function where `this` is permanently bound to the provided context.
 * This task simulates the behavior of the built-in `Function.prototype.bind` method.
 * You are not allowed to use the built-in `.bind()` method.
 */
export function bindContext<A extends any[], R>(
  fn: (this: any, ...args: A) => R,
  context: any
): (...args: A) => R {
  // Your code here
}