import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRoutesStub } from 'react-router';
import { describe, expect, it } from 'vitest';
import MainLayout from './main-layout';

function renderAt(path: string) {
  const Stub = createRoutesStub([
    {
      Component: MainLayout,
      children: [
        { path: '/', Component: () => <h1>Home page</h1> },
        { path: '/cv', Component: () => <h1>CV page</h1> },
      ],
    },
  ]);
  render(<Stub initialEntries={[path]} />);
}

describe('MainLayout', () => {
  it('renders the matched page inside the main template', async () => {
    renderAt('/');

    const heading = await screen.findByRole('heading', { level: 1, name: 'Home page' });
    expect(screen.getByRole('main')).toContainElement(heading);
  });

  it('leaves focus alone on the first render', async () => {
    renderAt('/');
    await screen.findByRole('heading', { name: 'Home page' });

    expect(screen.getByRole('main')).not.toHaveFocus();
  });

  it('moves focus to <main> after navigating to another page', async () => {
    renderAt('/');
    const nav = await screen.findByRole('navigation', { name: 'Main' });

    await userEvent.click(within(nav).getByRole('link', { name: 'CV' }));

    await screen.findByRole('heading', { name: 'CV page' });
    expect(screen.getByRole('main')).toHaveFocus();
  });
});
