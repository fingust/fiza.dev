import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MainTemplate } from './MainTemplate';

describe('MainTemplate', () => {
  it('renders the page content inside <main>', () => {
    render(
      <MainTemplate>
        <h1>Some page</h1>
      </MainTemplate>,
    );

    expect(screen.getByRole('main')).toContainElement(
      screen.getByRole('heading', { level: 1, name: 'Some page' }),
    );
  });

  it('includes the theme toggle', () => {
    render(<MainTemplate>content</MainTemplate>);

    expect(screen.getByRole('button', { name: /switch to/i })).toBeInTheDocument();
  });
});
