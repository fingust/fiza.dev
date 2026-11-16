import type { ReactNode } from 'react';
import { ThemeToggle } from '@/shared/ui/molecules/ThemeToggle';

/** Page frame shared by the whole site; the page content goes in `children`. */
export function MainTemplate({ children }: { children: ReactNode }) {
  return (
    <>
      <ThemeToggle />
      <main>{children}</main>
    </>
  );
}
