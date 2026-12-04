import type { ReactNode } from 'react';
import { Note } from '@/shared/ui/atoms/Note';
import type { Project } from '../../types';
import { ProjectList } from '../ProjectList';
import styles from './ProjectSection.module.css';

interface ProjectSectionProps {
  title: string;
  /** Aside shown between the heading and the projects. */
  note?: ReactNode;
  projects: Project[];
}

/** A titled group of project cards, with an optional note above them. */
export function ProjectSection({ title, note, projects }: ProjectSectionProps) {
  return (
    <section>
      <h2>{title}</h2>
      {note && <Note className={styles.note}>{note}</Note>}
      <ProjectList projects={projects} />
    </section>
  );
}
