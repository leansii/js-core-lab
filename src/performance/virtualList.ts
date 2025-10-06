/**
 * @topic Performance
 * @difficulty medium
 *
 * @description
 * Implement a virtual list.
 *
 * You are given a large list of items, but only a small portion of them is visible on the screen at any time.
 * A virtual list renders only the visible items, which helps to improve performance for long lists.
 *
 * Implement a function that takes the following arguments:
 * - `container`: The scrollable container element.
 * - `items`: The array of all items to render.
 * - `renderItem`: A function that takes an item and its index and returns an HTML string or a DOM element.
 *
 * The function should:
 * 1. Render only the items that are currently visible in the container.
 * 2. Update the rendered items on scroll.
 * 3. The container has a fixed height, and each item has a fixed height.
 *
 * For simplicity, you can assume that all items have the same height.
 *
 * @param {HTMLElement} container The scrollable container element.
 * @param {any[]} items The array of all items to render.
 * - `renderItem`: A function that takes an item and its index and returns an HTML string or a DOM element.
 * @param {{ itemHeight: number }} options Options for the virtual list.
 */
export function createVirtualList(
  container: HTMLElement,
  items: any[],
  renderItem: (item: any, index: number) => HTMLElement | string,
  options: { itemHeight: number }
) {
  // Your code here
}
