import { Check } from 'lucide-react';
import { competencies } from '../../data/skills';
import styles from './CompetencyList.module.css';

/** Professional competencies as a check-marked list, in two columns on wider screens. */
export function CompetencyList() {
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
