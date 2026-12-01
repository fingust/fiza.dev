import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Tooltip } from './Tooltip';

function renderTooltip(props: { closeOnPress?: boolean } = {}) {
  render(
    <Tooltip content="Copy email" {...props}>
      <button type="button">Copy</button>
    </Tooltip>,
  );
  return userEvent.setup();
}

describe('Tooltip', () => {
  it('shows on keyboard focus and describes its trigger', async () => {
    const user = renderTooltip();

    await user.tab();

    expect(await screen.findByRole('tooltip')).toHaveTextContent('Copy email');
    expect(screen.getByRole('button')).toHaveAccessibleDescription('Copy email');
  });

  it('closes on Escape', async () => {
    const user = renderTooltip();
    await user.tab();
    await screen.findByText('Copy email');

    await user.keyboard('{Escape}');

    expect(screen.queryByText('Copy email')).not.toBeInTheDocument();
  });

  it('stays open when its trigger is pressed', async () => {
    const user = renderTooltip({ closeOnPress: false });
    await user.tab();
    await screen.findByRole('tooltip');

    await user.keyboard('{Enter}');

    expect(screen.getByRole('tooltip')).toBeInTheDocument();
  });
});
