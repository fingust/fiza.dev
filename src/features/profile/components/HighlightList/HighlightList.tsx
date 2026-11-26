import { Card } from '@/shared/ui/atoms/Card';
import { profile } from '../../data/profile';
import styles from './HighlightList.module.css';

/** Key facts from the profile as a row of cards; stacks on narrow screens. */
export function HighlightList() {
  return (
    <ul className={styles.list}>
      {profile.highlights.map((highlight) => (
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
