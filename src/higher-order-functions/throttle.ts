/**
 * @topic Higher-order functions
 * @difficulty medium
 *
 * @description
 * Create a `throttle` function that takes a function and a time limit (in ms) as arguments.
 * When the throttled function is first invoked, it should call the original function immediately.
 * After that, the throttled function should not be able to be invoked again until the time limit has passed.
 * Once the time limit has passed, the next invocation should call the original function again, and so on.
 *
 * This is useful for rate-limiting function calls that are tied to frequent events, like scrolling or resizing the window.
 *
 * The throttled function should also have a `cancel` method that prevents any future invocations of the original function.
 *
 * @param {Function} func The function to throttle.
 * @param {number} limit The time limit in milliseconds.
 * @returns {Function} A new function that can be called at most once per `limit` milliseconds.
 */
export function throttle(func: (...args: any[]) => any, limit: number) {
  // Your code here
}
