import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { useClickOutside } from './useClickOutside';

function Example({ onOutside, enabled }: { onOutside: () => void; enabled?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, onOutside, enabled);
  return (
    <>
      <div ref={ref}>
        <button type="button">Inside</button>
      </div>
      <button type="button">Outside</button>
      <button type="button" onPointerDown={(event) => event.stopPropagation()}>
        Stops propagation
      </button>
    </>
  );
}

describe('useClickOutside', () => {
  it('calls the handler for clicks outside the element only', async () => {
    const onOutside = vi.fn<() => void>();
    render(<Example onOutside={onOutside} />);

    await userEvent.click(screen.getByRole('button', { name: 'Inside' }));
    expect(onOutside).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole('button', { name: 'Outside' }));
    expect(onOutside).toHaveBeenCalledOnce();
  });

  it('still sees clicks whose propagation another handler stops', async () => {
    const onOutside = vi.fn<() => void>();
    render(<Example onOutside={onOutside} />);

    await userEvent.click(screen.getByRole('button', { name: 'Stops propagation' }));

    expect(onOutside).toHaveBeenCalledOnce();
  });

  it('does nothing while disabled', async () => {
    const onOutside = vi.fn<() => void>();
    render(<Example onOutside={onOutside} enabled={false} />);

    await userEvent.click(screen.getByRole('button', { name: 'Outside' }));

    expect(onOutside).not.toHaveBeenCalled();
  });
});
