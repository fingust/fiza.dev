import type { ReactNode } from 'react';
import styles from './Timeline.module.css';

export interface TimelineEntry {
  key: string;
  content: ReactNode;
}

interface TimelineProps {
  entries: TimelineEntry[];
}

/**
 * Entries in order, each marked by a dot and joined by a line. The dot lines up with the
 * entry's first line; set `--timeline-dot-top` CSS variable if the content starts with larger text.
 */
export function Timeline({ entries }: TimelineProps) {
  return (
    <ol className={styles.timeline}>
      {entries.map((entry) => (
        <li key={entry.key} className={styles.entry}>
          {entry.content}
        </li>
      ))}
    </ol>
  );
}
