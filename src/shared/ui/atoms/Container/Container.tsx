import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';
import styles from './Container.module.css';

interface ContainerProps {
  size?: 'default' | 'narrow';
  className?: string;
  children: ReactNode;
}

/** Centers content horizontally with a max width and side padding. */
export function Container({ size = 'default', className, children }: ContainerProps) {
  return (
    <div className={cn(styles.container, size === 'narrow' && styles.narrow, className)}>
      {children}
    </div>
  );
}
