import { LucideProvider } from 'lucide-react';
import type { ReactNode } from 'react';
import { ICON_DEFAULTS } from './icon-defaults';

interface IconProviderProps {
  children: ReactNode;
}

/** Applies ICON_DEFAULTS to every Lucide icon inside it. */
export function IconProvider({ children }: IconProviderProps) {
  return <LucideProvider {...ICON_DEFAULTS}>{children}</LucideProvider>;
}
