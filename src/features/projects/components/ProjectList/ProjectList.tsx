import type { Project } from '../../types';
import { ProjectCard } from '../ProjectCard';
import styles from './ProjectList.module.css';

/** Project cards: one column on narrow screens, two side by side on wide ones. */
export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className={styles.list}>
      {projects.map((project) => (
        <li key={project.slug} className={styles.item}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
