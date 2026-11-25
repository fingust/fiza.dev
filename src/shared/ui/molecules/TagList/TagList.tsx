import { Tag } from '@/shared/ui/atoms/Tag';
import styles from './TagList.module.css';

interface TagListProps {
  items: string[];
}

/** Tags in a list that wraps onto new lines. */
export function TagList({ items }: TagListProps) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item} className={styles.item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}
