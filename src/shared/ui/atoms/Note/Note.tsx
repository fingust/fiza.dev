import { Info } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';
import styles from './Note.module.css';

interface NoteProps {
  children: ReactNode;
  className?: string;
}

/** A short aside, set apart from the main text with an info icon. */
export function Note({ children, className }: NoteProps) {
  return (
    <p className={cn(styles.note, className)}>
      <Info className={styles.icon} aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
