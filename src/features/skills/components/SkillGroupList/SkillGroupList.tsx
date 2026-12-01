import { TagList } from '@/shared/ui/molecules/TagList';
import { skillGroups } from '../../data/skills';
import styles from './SkillGroupList.module.css';

/** Technical skills: one row per group, its label beside its tags. */
export function SkillGroupList() {
  return (
    <dl className={styles.list}>
      {skillGroups.map((group) => (
        <div key={group.label} className={styles.group}>
          <dt className={styles.label}>{group.label}</dt>
          <dd className={styles.items}>
            <TagList items={group.items} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
