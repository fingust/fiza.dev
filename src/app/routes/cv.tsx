import { pageMeta, profile } from '@/features/profile';
import type { Route } from './+types/cv';

export const meta: Route.MetaFunction = () =>
  pageMeta({
    section: 'CV',
    description: `CV of ${profile.name}: experience, skills and education.`,
  });

export default function Cv() {
  return <h1>CV</h1>;
}
