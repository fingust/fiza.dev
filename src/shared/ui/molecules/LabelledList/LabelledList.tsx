import type { ReactNode } from 'react';
import styles from './LabelledList.module.css';

export interface LabelledListItem {
  label: string;
  content: ReactNode;
}

interface LabelledListProps {
  items: LabelledListItem[];
}

/** Rows of a short label beside its content, as a description list; stacked on narrow screens. */
export function LabelledList({ items }: LabelledListProps) {
  return (
    <dl className={styles.list}>
      {items.map((item) => (
        <div key={item.label} className={styles.row}>
          <dt className={styles.label}>{item.label}</dt>
          <dd className={styles.content}>{item.content}</dd>
        </div>
      ))}
    </dl>
  );
}
