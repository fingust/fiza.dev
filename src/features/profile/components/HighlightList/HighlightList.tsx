import { Card } from '@/shared/ui/atoms/Card';
import type { Highlight } from '../../types';
import styles from './HighlightList.module.css';

interface HighlightListProps {
  highlights: Highlight[];
}

/** Key facts from the profile as a row of cards; stacks on narrow screens. */
export function HighlightList({ highlights }: HighlightListProps) {
  return (
    <ul className={styles.list}>
      {highlights.map((highlight) => (
        <li key={highlight.value} className={styles.item}>
          <Card className={styles.card}>
            <p className={styles.value}>{highlight.value}</p>
            <p className={styles.label}>{highlight.label}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
}
