/**
 * @topic Async
 * @difficulty hard
 *
 * @description
 * Implement a request queue that processes async tasks with a controllable concurrency limit.
 *
 * The queue should have the following methods:
 * - `add(task)`: Adds a task to the queue. A task is an async function (a function that returns a Promise).
 * - `start()`: Starts processing the queue.
 * - `on('resolve', (result, task) => {})`: Event listener for when a task is successfully resolved.
 * - `on('reject', (error, task) => {})`: Event listener for when a task is rejected.
 * - `on('end', () => {})`: Event listener for when all tasks in the queue have been processed.
 *
 * The constructor of the queue should accept an options object with a `concurrency` property,
 * which specifies the maximum number of tasks to run in parallel.
 *
 * @example
 * const queue = new RequestQueue({ concurrency: 2 });
 * queue.add(() => new Promise(resolve => setTimeout(() => resolve(1), 100)));
 * queue.add(() => new Promise(resolve => setTimeout(() => resolve(2), 50)));
 * queue.add(() => new Promise(reject => setTimeout(() => reject(3), 70)));
 *
 * queue.on('resolve', (result, task) => console.log(`Task resolved with ${result}`));
 * queue.on('reject', (error, task) => console.log(`Task rejected with ${error}`));
 * queue.on('end', () => console.log('All tasks finished'));
 *
 * queue.start();
 *
 * // Expected output:
 * // Task resolved with 2
 * // Task rejected with 3
 * // Task resolved with 1
 * // All tasks finished
 */
export class RequestQueue {
  // Your code here
}
