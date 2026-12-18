import { pageMeta, profile } from '@/features/profile';
import { clientProjects, personalProjects, ProjectSection } from '@/features/projects';
import { Container } from '@/shared/ui/atoms/Container';
import { Stack } from '@/shared/ui/atoms/Stack';
import { PageHeader } from '@/shared/ui/molecules/PageHeader';
import type { Route } from './+types/projects';

export const meta: Route.MetaFunction = () =>
  pageMeta({
    section: 'Projects',
    description: `Projects by ${profile.name}, with the technologies used and contributions.`,
  });

export default function Projects() {
  return (
    <Container>
      <Stack>
        <PageHeader title="Projects" />

        <ProjectSection title="Personal work" projects={personalProjects} />

        <ProjectSection
          title="Professional work"
          note="Built while employed at software companies, for their clients and internal teams. Names and code are under NDA, so these describe the type of project and my part in it."
          projects={clientProjects}
        />
      </Stack>
    </Container>
  );
}
