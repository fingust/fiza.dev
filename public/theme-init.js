/*
 * Applies the saved or system theme before first paint, so the page never
 * flashes the wrong theme. Loaded as a plain blocking <script> in index.html.
 *
 * 1. Use the theme saved by the toggle ('theme' in localStorage), if any.
 * 2. Otherwise follow the OS setting (prefers-color-scheme).
 * 3. Write the result to <html data-theme>, which switches the CSS tokens.
 *
 * Also sets <html data-preload>, which turns transitions off until the app has hydrated
 * (removed in root.tsx), so corrections after hydration don't animate.
 *
 * localStorage can throw when storage is blocked; fall back to light then.
 * Wrapped in an IIFE so nothing leaks into the global scope.
 */
(function () {
  document.documentElement.dataset.preload = '';
  try {
    const saved = localStorage.getItem('theme');
    const dark = saved
      ? saved === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  } catch {
    document.documentElement.dataset.theme = 'light';
  }
})();
