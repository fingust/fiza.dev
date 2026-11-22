import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MobileMenu } from './MobileMenu';

const menuButton = () => screen.getByRole('button', { name: /menu/i });

// The panel is found through the button, which also checks that the button points at it.
function panelLink(name: string) {
  const panel = document.getElementById(menuButton().getAttribute('aria-controls') ?? '');
  if (!panel) throw new Error('menu panel not found');
  return within(panel).getByRole('link', { name });
}

async function renderOpenMenu() {
  render(
    <MemoryRouter>
      <MobileMenu
        links={[
          { to: '/', label: 'Home' },
          { to: '/cv', label: 'CV' },
        ]}
      />
      <button type="button">Outside</button>
    </MemoryRouter>,
  );
  const user = userEvent.setup();
  await user.click(menuButton());
  expect(menuButton()).toHaveAttribute('aria-expanded', 'true');
  return user;
}

describe('MobileMenu', () => {
  // jsdom has no layout or checkVisibility; tests decide whether the menu counts as visible.
  beforeEach(() => {
    Element.prototype.checkVisibility = vi.fn<() => boolean>(() => true);
  });

  afterEach(() => {
    delete (Element.prototype as Partial<Element>).checkVisibility;
  });

  it('shows the links when opened and hides them when closed again', async () => {
    const user = await renderOpenMenu();
    expect(panelLink('Home')).toBeVisible();
    expect(menuButton()).toHaveAccessibleName('Close menu');

    await user.click(menuButton());

    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
    expect(menuButton()).toHaveAccessibleName('Open menu');
    expect(screen.queryByRole('link', { name: 'Home' })).not.toBeInTheDocument();
  });

  it('moves Tab from the button into the open menu', async () => {
    const user = await renderOpenMenu();

    await user.tab();

    expect(panelLink('Home')).toHaveFocus();
    expect(menuButton()).toHaveAttribute('aria-expanded', 'true');
  });

  it('closes on Escape and returns focus to the button', async () => {
    const user = await renderOpenMenu();
    panelLink('CV').focus();

    await user.keyboard('{Escape}');

    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
    expect(menuButton()).toHaveFocus();
  });

  it('closes when a link is chosen', async () => {
    const user = await renderOpenMenu();

    await user.click(panelLink('CV'));

    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes on a click outside the menu', async () => {
    const user = await renderOpenMenu();

    await user.click(document.body);

    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes when focus leaves the menu', async () => {
    const user = await renderOpenMenu();
    panelLink('CV').focus();

    await user.tab();

    expect(screen.getByRole('button', { name: 'Outside' })).toHaveFocus();
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes when the layout hides it', async () => {
    await renderOpenMenu();
    vi.mocked(Element.prototype.checkVisibility).mockReturnValue(false);

    act(() => window.dispatchEvent(new Event('resize')));

    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
  });
});
