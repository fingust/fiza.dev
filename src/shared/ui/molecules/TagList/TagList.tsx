import { Tag } from '@/shared/ui/atoms/Tag';
import styles from './TagList.module.css';

interface TagListProps {
  items: string[];
  /** Accessible name for the list, when no visible heading names it. */
  label?: string;
}

/** Tags in a list that wraps onto new lines. */
export function TagList({ items, label }: TagListProps) {
  return (
    <ul className={styles.list} aria-label={label}>
      {items.map((item) => (
        <li key={item} className={styles.item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}
