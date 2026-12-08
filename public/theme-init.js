/*
 * Runs as a blocking <script> before first paint, so the page never flashes the wrong theme.
 * data-preload turns CSS transitions off until root.tsx removes it after hydration, so
 * corrections after hydration don't animate.
 */
(function () {
  const root = document.documentElement;

  function pickTheme() {
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      return 'light';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  root.dataset.theme = pickTheme();
  root.dataset.preload = '';
})();
