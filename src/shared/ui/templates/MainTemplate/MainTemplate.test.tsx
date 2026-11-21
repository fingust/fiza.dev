import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { MainTemplate } from './MainTemplate';

describe('MainTemplate', () => {
  it('renders the header, the page content inside <main>, and the footer', () => {
    render(
      <MemoryRouter>
        <MainTemplate brand="Jane Doe" links={[{ to: '/', label: 'Home' }]} owner="Jane Doe">
          <h1>Some page</h1>
        </MainTemplate>
      </MemoryRouter>,
    );

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toContainElement(
      screen.getByRole('heading', { level: 1, name: 'Some page' }),
    );
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });
});
