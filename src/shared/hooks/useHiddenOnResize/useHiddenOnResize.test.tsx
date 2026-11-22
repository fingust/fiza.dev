import { act, render } from '@testing-library/react';
import { useRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useHiddenOnResize } from './useHiddenOnResize';

function Example({ onHidden, enabled }: { onHidden: () => void; enabled?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useHiddenOnResize(ref, onHidden, enabled);
  return <div ref={ref} />;
}

const resize = () => act(() => window.dispatchEvent(new Event('resize')));

describe('useHiddenOnResize', () => {
  // jsdom has no layout or checkVisibility; tests decide whether the element counts as visible.
  const checkVisibility = vi.fn<() => boolean>();

  beforeEach(() => {
    checkVisibility.mockReturnValue(true);
    Element.prototype.checkVisibility = checkVisibility;
  });

  afterEach(() => {
    delete (Element.prototype as Partial<Element>).checkVisibility;
  });

  it('calls the handler when a resize leaves the element hidden', () => {
    const onHidden = vi.fn<() => void>();
    render(<Example onHidden={onHidden} />);

    resize();
    expect(onHidden).not.toHaveBeenCalled();

    checkVisibility.mockReturnValue(false);
    resize();
    expect(onHidden).toHaveBeenCalledOnce();
  });

  it('calls the handler once per change to hidden, not on every resize', () => {
    const onHidden = vi.fn<() => void>();
    render(<Example onHidden={onHidden} />);

    checkVisibility.mockReturnValue(false);
    resize();
    resize();
    resize();
    expect(onHidden).toHaveBeenCalledOnce();

    checkVisibility.mockReturnValue(true);
    resize();
    checkVisibility.mockReturnValue(false);
    resize();
    expect(onHidden).toHaveBeenCalledTimes(2);
  });

  it('does nothing while disabled', () => {
    const onHidden = vi.fn<() => void>();
    render(<Example onHidden={onHidden} enabled={false} />);

    checkVisibility.mockReturnValue(false);
    resize();

    expect(onHidden).not.toHaveBeenCalled();
  });
});
