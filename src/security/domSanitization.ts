/**
 * @topic Security
 * @difficulty medium
 *
 * @description
 * Implement a function to sanitize an HTML string to prevent Cross-Site Scripting (XSS) attacks.
 *
 * The function should take a string of HTML as input and return a "safe" version of it.
 * A safe version should:
 * 1. Remove all `<script>` tags and their content.
 * 2. Remove all attributes that can execute JavaScript, such as `onclick`, `onerror`, `onmouseover`, etc.
 * 3. (Optional) Allow a whitelist of safe tags and attributes.
 *
 * This is a fundamental security measure for any application that displays user-generated content.
 *
 * @param {string} htmlString The HTML string to sanitize.
 * @returns {string} The sanitized HTML string.
 *
 * @example
 * const dirtyHTML = `<p>Hello <script>alert('XSS')</script><a href="#" onclick="alert('hacked')">click me</a></p>`;
 * const cleanHTML = sanitizeHTML(dirtyHTML);
 * // Expected output: `<p>Hello <a>click me</a></p>` or similar, without script tags and onclick attributes.
 */
export function sanitizeHTML(htmlString: string): string {
  // Your code here
}
