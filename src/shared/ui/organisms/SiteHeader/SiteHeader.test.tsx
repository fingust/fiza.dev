import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { SiteHeader } from './SiteHeader';

describe('SiteHeader', () => {
  it('renders the brand and the nav links', () => {
    render(
      <MemoryRouter>
        <SiteHeader
          brand="Jane Doe"
          links={[
            { to: '/', label: 'Home' },
            { to: '/cv', label: 'CV' },
          ]}
        />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Jane Doe' })).toHaveAttribute('href', '/');
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(nav).toContainElement(screen.getByRole('link', { name: 'Home' }));
    expect(nav).toContainElement(screen.getByRole('link', { name: 'CV' }));
  });
});
