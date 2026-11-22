import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';
import styles from './IconButton.module.css';

interface IconButtonProps extends Omit<ComponentProps<'button'>, 'aria-label' | 'children'> {
  /** Accessible name; the icon alone isn't announced. */
  label: string;
  /** The icon. */
  children: ReactNode;
}

/** Square button showing only an icon. */
export function IconButton({ label, className, children, ...props }: IconButtonProps) {
  return (
    <button type="button" {...props} aria-label={label} className={cn(styles.button, className)}>
      {children}
    </button>
  );
}
