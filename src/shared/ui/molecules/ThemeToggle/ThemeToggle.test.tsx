import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { ThemeProvider } from '@/shared/theme';
import { ThemeToggle } from './ThemeToggle';

function renderToggle() {
  return render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  );
}

describe('ThemeToggle', () => {
  afterEach(() => {
    delete document.documentElement.dataset.theme;
  });

  it.each([
    ['dark', 'Switch to light theme'],
    ['light', 'Switch to dark theme'],
  ])('offers the opposite theme when the current one is %s', (theme, label) => {
    document.documentElement.dataset.theme = theme;
    renderToggle();

    expect(screen.getByRole('button', { name: label })).toBeInTheDocument();
  });

  it('flips its label when clicked', async () => {
    const user = userEvent.setup();
    document.documentElement.dataset.theme = 'light';
    renderToggle();

    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }));

    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument();
  });
});
