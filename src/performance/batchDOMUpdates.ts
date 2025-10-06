/**
 * @topic Performance
 * @difficulty medium
 *
 * @description
 * Implement a function that batches DOM updates.
 *
 * Frequent and small DOM manipulations can be inefficient and lead to performance issues like layout thrashing.
 * A common optimization is to batch multiple updates and apply them together.
 *
 * Implement a function `batchDOMUpdates` that takes a function as an argument.
 * The passed function will contain one or more DOM manipulation calls.
 * The `batchDOMUpdates` function should schedule the passed function to be executed in the next animation frame using `requestAnimationFrame`.
 *
 * This ensures that all DOM updates within the function are processed together before the browser's next repaint, improving rendering performance.
 *
 * @param {() => void} updateFn A function containing DOM updates to be batched.
 */
export function batchDOMUpdates(updateFn: () => void) {
  // Your code here
}
