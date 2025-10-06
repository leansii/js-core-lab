/**
 * @topic Performance
 * @difficulty hard
 *
 * @description
 * Implement a function that offloads a heavy computation to a Web Worker.
 *
 * Web Workers allow you to run scripts in a background thread, preventing the main thread (and thus the UI) from freezing.
 *
 * 1.  Create a worker script file (e.g., `heavyTask.worker.ts`). This script will listen for messages, perform a heavy computation (e.g., calculate the nth Fibonacci number, sort a large array), and post the result back.
 * 2.  Implement the `offloadTaskToWorker` function.
 *     - It should take the data needed for the computation as an argument.
 *     - It should create a new `Worker` instance using the worker script.
 *     - It should send the data to the worker.
 *     - It should return a Promise that resolves with the result from the worker or rejects if an error occurs.
 *     - It should terminate the worker after the task is complete to free up resources.
 *
 * @param {any} taskData The data to send to the worker for computation.
 * @returns {Promise<any>} A promise that resolves with the result from the worker.
 */
export function offloadTaskToWorker(taskData: any): Promise<any> {
  // Your code here. You will need to create a worker file.
  // Example: const worker = new Worker(new URL('./heavyTask.worker.ts', import.meta.url));
}
