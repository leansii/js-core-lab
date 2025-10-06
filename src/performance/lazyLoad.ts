/**
 * @topic Performance
 * @difficulty medium
 *
 * @description
 * Implement lazy loading for images using the IntersectionObserver API.
 *
 * You are given a set of images in the DOM with a `data-src` attribute containing the URL of the image to load.
 * Initially, these images have a placeholder `src`.
 *
 * Implement a function that takes a selector for the images and lazy-loads them.
 * When an image enters the viewport, its `src` attribute should be updated to the value of its `data-src` attribute.
 *
 * The function should:
 * 1. Use IntersectionObserver to monitor when images enter the viewport.
 * 2. When an image is intersecting, update its `src` attribute.
 * 3. Once an image is loaded, stop observing it to save resources.
 *
 * @param {string} selector A CSS selector for the images to lazy-load.
 */
export function lazyLoadImages(selector: string) {
  // Your code here
}
