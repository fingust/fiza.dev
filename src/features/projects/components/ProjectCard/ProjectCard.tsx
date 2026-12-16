import { GitHubIcon } from '@/shared/icons';
import { ButtonLink } from '@/shared/ui/atoms/ButtonLink';
import { Card } from '@/shared/ui/atoms/Card';
import { TagList } from '@/shared/ui/molecules/TagList';
import type { Project } from '../../types';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  project: Project;
}

/** A project's title, context, summary, technologies and contributions. */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card as="article" id={project.slug} className={styles.card}>
      <header className={styles.header}>
        <h3 className={styles.title}>{project.title}</h3>
        {project.context && <p className={styles.meta}>{project.context}</p>}
      </header>

      <p>{project.summary}</p>

      <TagList items={project.tech} label="Technologies" />

      <ul aria-label="Contributions">
        {project.contributions.map((contribution) => (
          <li key={contribution}>{contribution}</li>
        ))}
      </ul>

      {project.sourceUrl && (
        <p>
          <ButtonLink to={project.sourceUrl} variant="secondary">
            <GitHubIcon />
            Source code
          </ButtonLink>
        </p>
      )}
    </Card>
  );
}
