/*
 * The theme lives in <html data-theme>: public/theme-init.js sets it before
 * first paint, and this module reads and updates it. React subscribes through
 * useSyncExternalStore (see useTheme).
 */

export type Theme = 'light' | 'dark';

/** localStorage key; public/theme-init.js uses the same one (guarded by a test). */
export const THEME_STORAGE_KEY = 'theme';

const listeners = new Set<() => void>();

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

// There is no document when pages are rendered at build time; the browser
// switches to the real theme right after hydration.
export function getServerSnapshot(): Theme {
  return 'light';
}

export function toggleTheme() {
  const next: Theme = getSnapshot() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  saveTheme(next);
  listeners.forEach((listener) => listener());
}

function saveTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode); the toggle still works for this visit.
  }
}
