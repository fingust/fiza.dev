import type { ReactNode } from 'react';
import styles from './IconSwap.module.css';

interface IconSwapProps {
  first: ReactNode;
  second: ReactNode;
  /** Shows `second` instead of `first`. */
  isSwapped: boolean;
}

/** Two icons in the same spot that turn and fade into each other. */
export function IconSwap({ first, second, isSwapped }: IconSwapProps) {
  return (
    <span className={styles.swap} data-swapped={isSwapped}>
      <span className={styles.first}>{first}</span>
      <span className={styles.second}>{second}</span>
    </span>
  );
}
