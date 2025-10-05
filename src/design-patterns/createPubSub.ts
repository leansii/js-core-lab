/**
 * @topic Design Patterns
 * @difficulty medium
 *
 * @description
 * Implement the "Publish/Subscribe" (Pub/Sub) design pattern.
 * Your function should create an object with `subscribe` and `publish` methods.
 * This pattern allows components of a system to communicate without knowing about each other directly.
 */
interface PubSub {
  subscribe: (event: string, callback: (...args: any[]) => void) => () => void;
  publish: (event: string, ...args: any[]) => void;
}

export function createPubSub(): PubSub {
  // Your code here
}