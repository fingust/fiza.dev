import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { MainTemplate } from './MainTemplate';

function renderTemplate() {
  render(
    <MemoryRouter>
      <MainTemplate brand="Jane Doe" links={[{ to: '/', label: 'Home' }]} owner="Jane Doe">
        <h1>Some page</h1>
      </MainTemplate>
    </MemoryRouter>,
  );
}

describe('MainTemplate', () => {
  it('renders the header, the page content inside <main>, and the footer', () => {
    renderTemplate();

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toContainElement(
      screen.getByRole('heading', { level: 1, name: 'Some page' }),
    );
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('starts with a skip link that targets <main>', async () => {
    renderTemplate();

    await userEvent.tab();

    const skipLink = screen.getByRole('link', { name: 'Skip to content' });
    expect(skipLink).toHaveFocus();
    const target = document.querySelector(skipLink.getAttribute('href') ?? '');
    expect(target).toBe(screen.getByRole('main'));
  });
});
