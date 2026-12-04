import { Check } from 'lucide-react';
import styles from './CompetencyList.module.css';

/** Professional competencies as a check-marked list, in two columns on wider screens. */
export function CompetencyList({ competencies }: { competencies: string[] }) {
  return (
    <ul className={styles.list}>
      {competencies.map((competency) => (
        <li key={competency} className={styles.item}>
          <Check className={styles.icon} aria-hidden="true" />
          {competency}
        </li>
      ))}
    </ul>
  );
}
