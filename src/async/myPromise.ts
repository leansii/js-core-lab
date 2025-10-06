/**
 * @topic Async
 * @difficulty very hard
 *
 * @description
 * Implement your own `MyPromise` class that follows the Promise/A+ specification.
 *
 * The `MyPromise` class should have:
 * - A `constructor` that takes an `executor` function. The executor takes two arguments, `resolve` and `reject`.
 * - A `then` method for handling fulfillment and rejection. It should be chainable.
 * - A `catch` method for handling rejection only.
 *
 * This is a challenging exercise to deepen your understanding of how Promises work under the hood.
 * You should aim to pass the official Promise/A+ compliance test suite.
 *
 * @see https://github.com/promises-aplus/promises-tests
 *
 * @example
 * const promise = new MyPromise((resolve, reject) => {
 *   setTimeout(() => {
 *     resolve('Success!');
 *   }, 100);
 * });
 *
 * promise
 *   .then(result => {
 *     console.log(result); // 'Success!'
 *     return 'Next success';
 *   })
 *   .then(nextResult => {
 *     console.log(nextResult); // 'Next success'
 *   });
 */
export class MyPromise {
  // Your code here
}
