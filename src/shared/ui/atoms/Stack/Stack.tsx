import type { ReactNode } from 'react';
import styles from './Stack.module.css';

interface StackProps {
  children: ReactNode;
}

/** Lays its children out in a column and spaces them evenly. */
export function Stack({ children }: StackProps) {
  return <div className={styles.stack}>{children}</div>;
}
