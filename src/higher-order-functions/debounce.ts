/**
 * @topic Higher-Order Functions
 * @difficulty medium
 *
 * @description
 * Implement a `debounce` function. It takes a function and a delay `wait` (in ms).
 * It should return a new function that delays invoking the original function
 * until after `wait` milliseconds have elapsed since the last time the new function was invoked.
 * This is a standard technique for optimizing performance on frequently-triggered events
 * (e.g., text input, window resizing).
 */
export function debounce<A extends any[]>(
  fn: (...args: A) => void,
  wait: number
): (...args: A) => void {
  // Your code here
}