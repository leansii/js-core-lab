// This is a Web Worker script.
// It runs in a separate thread from the main UI thread.

// Listen for messages from the main thread
self.onmessage = (event) => {
  const data = event.data;

  // --- Example of a heavy task: Calculate Fibonacci ---
  function fibonacci(num: number): number {
    if (num <= 1) return 1;
    return fibonacci(num - 1) + fibonacci(num - 2);
  }

  try {
    // Perform the heavy computation
    const result = fibonacci(data);

    // Send the result back to the main thread
    self.postMessage({ result });
  } catch (error) {
    // Send an error message back to the main thread
    self.postMessage({ error: (error as Error).message });
  }
};
