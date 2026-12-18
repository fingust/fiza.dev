import { Link } from 'react-router';
import { pageMeta } from '@/features/profile';
import { Container } from '@/shared/ui/atoms/Container';
import { Stack } from '@/shared/ui/atoms/Stack';
import { PageHeader } from '@/shared/ui/molecules/PageHeader';
import type { Route } from './+types/not-found';

export const meta: Route.MetaFunction = () => [
  ...pageMeta({ section: 'Page not found', description: 'This page doesn’t exist.' }),
  // Keep error pages out of search results.
  { name: 'robots', content: 'noindex' },
];

export default function NotFound() {
  return (
    <Container>
      <Stack>
        <PageHeader title="Page not found" />
        <p>
          The page you are looking for doesn’t exist. <Link to="/">Back to home</Link>
        </p>
      </Stack>
    </Container>
  );
}
