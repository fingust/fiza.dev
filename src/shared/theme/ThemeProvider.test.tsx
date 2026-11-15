import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { THEME_STORAGE_KEY } from './theme-context';
import { ThemeProvider } from './ThemeProvider';
import { useTheme } from './useTheme';

const renderTheme = () => renderHook(useTheme, { wrapper: ThemeProvider });
const appliedTheme = () => document.documentElement.dataset.theme;

describe('ThemeProvider', () => {
  afterEach(() => {
    delete document.documentElement.dataset.theme;
  });

  it('starts from the theme already set on <html>', () => {
    document.documentElement.dataset.theme = 'dark';

    const { result } = renderTheme();

    expect(result.current.theme).toBe('dark');
  });

  it('toggles the theme, updates <html> and saves the choice', () => {
    document.documentElement.dataset.theme = 'light';
    const { result } = renderTheme();

    act(() => result.current.toggleTheme());

    expect(result.current.theme).toBe('dark');
    expect(appliedTheme()).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });

  it('still toggles when storage is unavailable', () => {
    document.documentElement.dataset.theme = 'light';
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });
    const { result } = renderTheme();

    act(() => result.current.toggleTheme());

    expect(appliedTheme()).toBe('dark');
  });

  it('throws when useTheme is used outside the provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => renderHook(useTheme)).toThrow('useTheme must be used inside <ThemeProvider>');
  });
});
