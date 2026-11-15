import { afterEach, describe, expect, it, vi } from 'vitest';
import themeInitScript from '../../../public/theme-init.js?raw';
import { THEME_STORAGE_KEY } from './theme-context';

/**
 * public/theme-init.js is copied as-is (not bundled), so it can't import
 * THEME_STORAGE_KEY. These tests run the real script and fail if its storage
 * key ever drifts from the one ThemeProvider uses.
 */
function runThemeInit() {
  new Function(themeInitScript)();
}

function mockSystemPrefersDark(prefersDark: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: prefersDark })),
  );
}

const appliedTheme = () => document.documentElement.dataset.theme;

describe('theme-init.js', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    delete document.documentElement.dataset.theme;
  });

  it('applies the theme saved under THEME_STORAGE_KEY', () => {
    mockSystemPrefersDark(false);
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');

    runThemeInit();

    expect(appliedTheme()).toBe('dark');
  });

  it('prefers the saved theme over the system setting', () => {
    mockSystemPrefersDark(true);
    localStorage.setItem(THEME_STORAGE_KEY, 'light');

    runThemeInit();

    expect(appliedTheme()).toBe('light');
  });

  it.each([
    [true, 'dark'],
    [false, 'light'],
  ])('follows the system setting when nothing is saved (prefers dark: %s)', (dark, expected) => {
    mockSystemPrefersDark(dark);

    runThemeInit();

    expect(appliedTheme()).toBe(expected);
  });

  it('falls back to light when storage is unavailable', () => {
    mockSystemPrefersDark(true);
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });

    runThemeInit();

    expect(appliedTheme()).toBe('light');
  });
});
