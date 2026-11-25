import type { ReactNode } from 'react';
import styles from './ExperienceEntry.module.css';

interface ExperienceEntryProps {
  title: string;
  /** Shown under the title, e.g. the employer or school; may be a link. */
  subtitle: ReactNode;
  /** Shown on the right, e.g. the period. */
  aside: string;
  children?: ReactNode;
}

/** A job or qualification: title and subtitle, aside on the right, details below. */
export function ExperienceEntry({ title, subtitle, aside, children }: ExperienceEntryProps) {
  return (
    <>
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
        <p className={styles.aside}>{aside}</p>
      </div>
      {children && <div className={styles.details}>{children}</div>}
    </>
  );
}
