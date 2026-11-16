import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { THEME_STORAGE_KEY } from './theme-store';
import { useTheme } from './useTheme';

const appliedTheme = () => document.documentElement.dataset.theme;

describe('useTheme', () => {
  afterEach(() => {
    delete document.documentElement.dataset.theme;
  });

  it('reads the theme from <html data-theme>', () => {
    document.documentElement.dataset.theme = 'dark';

    const { result } = renderHook(useTheme);

    expect(result.current.theme).toBe('dark');
  });

  it('toggles the theme, updates <html> and saves the choice', () => {
    document.documentElement.dataset.theme = 'light';
    const { result } = renderHook(useTheme);

    act(() => result.current.toggleTheme());

    expect(result.current.theme).toBe('dark');
    expect(appliedTheme()).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });

  it('keeps every component in sync', () => {
    document.documentElement.dataset.theme = 'light';
    const first = renderHook(useTheme);
    const second = renderHook(useTheme);

    act(() => first.result.current.toggleTheme());

    expect(second.result.current.theme).toBe('dark');
  });

  it('still toggles when storage is unavailable', () => {
    document.documentElement.dataset.theme = 'light';
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });
    const { result } = renderHook(useTheme);

    act(() => result.current.toggleTheme());

    expect(appliedTheme()).toBe('dark');
  });
});
