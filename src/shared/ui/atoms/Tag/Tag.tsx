import type { ReactNode } from 'react';
import styles from './Tag.module.css';

interface TagProps {
  children: ReactNode;
}

/** Short label shown as a small pill. */
export function Tag({ children }: TagProps) {
  return <span className={styles.tag}>{children}</span>;
}
