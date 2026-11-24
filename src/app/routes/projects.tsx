import { pageMeta, profile } from '@/features/profile';
import { projects } from '@/features/projects';
import { Container } from '@/shared/ui/atoms/Container';
import type { Route } from './+types/projects';

export const meta: Route.MetaFunction = () =>
  pageMeta({
    section: 'Projects',
    description: `Projects by ${profile.name}, with the technologies used and contributions.`,
  });

export default function Projects() {
  return (
    <Container>
      <h1>Projects</h1>

      {projects.map((project) => (
        <article key={project.slug}>
          <h2>{project.title}</h2>
          {project.context && <p>{project.context}</p>}
          <p>{project.summary}</p>
          <ul aria-label="Technologies">
            {project.tech.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <ul aria-label="Contributions">
            {project.contributions.map((contribution) => (
              <li key={contribution}>{contribution}</li>
            ))}
          </ul>
        </article>
      ))}
    </Container>
  );
}
