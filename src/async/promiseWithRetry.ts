/**
 * @topic Async
 * @difficulty hard
 *
 * @description
 * Write a function `promiseWithRetry` that takes an async operation (a function returning a promise),
 * a number of retries, and a delay.
 * The function should attempt to perform the operation. If it fails, it should retry
 * after the specified delay, up to the retry limit.
 */
export async function promiseWithRetry<T>(
  asyncOperation: () => Promise<T>,
  retries: number,
  delay: number
): Promise<T> {
  // Your code here
}