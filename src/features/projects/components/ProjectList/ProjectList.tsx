import type { Project } from '../../types';
import { ProjectCard } from '../ProjectCard';
import styles from './ProjectList.module.css';

interface ProjectListProps {
  projects: Project[];
}

/** Project cards: one column on narrow screens, two side by side on wide ones; a lone last card spans both. */
export function ProjectList({ projects }: ProjectListProps) {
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
