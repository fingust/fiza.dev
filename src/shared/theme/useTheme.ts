import { useSyncExternalStore } from 'react';
import { getServerSnapshot, getSnapshot, subscribe, toggleTheme, type Theme } from './theme-store';

/** Current theme and a toggle; every component using it stays in sync. */
export function useTheme(): { theme: Theme; toggleTheme: () => void } {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return { theme, toggleTheme };
}
