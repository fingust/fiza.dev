import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { announce } from '@react-aria/live-announcer';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ContactLinks } from './ContactLinks';

const EMAIL = 'jane@example.com';

vi.mock('@react-aria/live-announcer', () => ({ announce: vi.fn<(message: string) => void>() }));

function renderContactLinks() {
  render(
    <MemoryRouter>
      <ContactLinks email={EMAIL} linkedinUrl="https://linkedin.com/in/jane" />
    </MemoryRouter>,
  );
}

describe('ContactLinks', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('copies the email address and confirms it, also to screen readers', async () => {
    const user = userEvent.setup();
    renderContactLinks();

    await user.click(screen.getByRole('button', { name: 'Copy email' }));

    await expect(navigator.clipboard.readText()).resolves.toBe(EMAIL);
    expect(await screen.findByRole('button', { name: 'Email copied' })).toBeInTheDocument();
    expect(announce).toHaveBeenCalledWith('Email copied');
  });

  it('tells the user when copying fails', async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'));
    renderContactLinks();

    await user.click(screen.getByRole('button', { name: 'Copy email' }));

    expect(await screen.findByRole('button', { name: 'Copy failed' })).toBeInTheDocument();
    expect(announce).toHaveBeenCalledWith('Copy failed');
  });

  it('resets the confirmation after timeout', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    renderContactLinks();

    await user.click(screen.getByRole('button', { name: 'Copy email' }));
    // The copy is async; wait for its result before moving the clock.
    await screen.findByRole('button', { name: 'Email copied' });
    act(() => vi.advanceTimersByTime(2000));

    expect(screen.getByRole('button', { name: 'Copy email' })).toBeInTheDocument();
  });
});
