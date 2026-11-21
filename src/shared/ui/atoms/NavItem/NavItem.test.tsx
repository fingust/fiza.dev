import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { NavItem } from './NavItem';

function renderAt(path: string, end?: boolean) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <NavItem to="/projects" end={end}>
        Projects
      </NavItem>
    </MemoryRouter>,
  );
}

const link = () => screen.getByRole('link', { name: 'Projects' });

describe('NavItem', () => {
  it('marks the link for the current page with aria-current', () => {
    renderAt('/projects');

    expect(link()).toHaveAttribute('aria-current', 'page');
  });

  it('marks the link on nested paths', () => {
    renderAt('/projects/some-project');

    expect(link()).toHaveAttribute('aria-current', 'page');
  });

  it('does not mark the link on nested paths when `end` is set', () => {
    renderAt('/projects/some-project', true);

    expect(link()).not.toHaveAttribute('aria-current');
  });

  it('does not mark the link on other pages', () => {
    renderAt('/cv');

    expect(link()).not.toHaveAttribute('aria-current');
  });
});
