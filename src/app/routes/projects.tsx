import { pageMeta, profile } from '@/features/profile';
import type { Route } from './+types/projects';

export const meta: Route.MetaFunction = () =>
  pageMeta({
    section: 'Projects',
    description: `Projects by ${profile.name}, with the technologies used and contributions.`,
  });

export default function Projects() {
  return <h1>Projects</h1>;
}
