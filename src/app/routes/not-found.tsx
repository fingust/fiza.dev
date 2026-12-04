import { Link } from 'react-router';
import { pageMeta } from '@/features/profile';
import { Container } from '@/shared/ui/atoms/Container';
import type { Route } from './+types/not-found';

export const meta: Route.MetaFunction = () => [
  ...pageMeta({ section: 'Page not found', description: 'This page doesn’t exist.' }),
  // Keep error pages out of search results.
  { name: 'robots', content: 'noindex' },
];

export default function NotFound() {
  return (
    <Container>
      <h1>Page not found</h1>
      <p>
        The page you are looking for doesn’t exist. <Link to="/">Back to home</Link>
      </p>
    </Container>
  );
}
