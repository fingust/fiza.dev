import { pageMeta, profile } from '@/features/profile';
import { ProjectList, projects } from '@/features/projects';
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
      <ProjectList projects={projects} />
    </Container>
  );
}
