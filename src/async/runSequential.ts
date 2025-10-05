type AsyncJob<T> = () => Promise<T>;

/**
 * Task:
  * Write a function which accept array of async tasks and runs it strictly in order and waits for finishing each before start new.
 * Requirements:
  * Each task should run in strict order, even if previous delayed.
  * The order of results should meet the order of incoming tasks
  * Function should be a generic type
 * Example of call
  const results = await runSequential([
    () => Promise.resolve(1),
    () => new Promise(res => setTimeout(() => res(2), 100)),
    () => Promise.resolve(3)
  ])

  console.log(results) // [1, 2, 3]
**/

export async function runSequential<T>(jobs: AsyncJob<T>[]): Promise<T> {

}
