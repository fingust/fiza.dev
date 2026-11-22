import { type RefObject, useEffect, useEffectEvent } from 'react';

/**
 * Calls `onHidden` once when a window resize hides the `ref` element (e.g. CSS hides it at
 * a breakpoint), while `enabled`.
 */
export function useHiddenOnResize(
  ref: RefObject<HTMLElement | null>,
  onHidden: () => void,
  enabled = true,
) {
  const handleHidden = useEffectEvent(onHidden);

  useEffect(() => {
    if (!enabled) return;
    const isVisible = () => ref.current?.checkVisibility() ?? false;

    // Resize can fire many times in a row; only the change from visible to hidden counts.
    let wasVisible = isVisible();
    const controller = new AbortController();
    window.addEventListener(
      'resize',
      () => {
        const visible = isVisible();
        if (wasVisible && !visible) handleHidden();
        wasVisible = visible;
      },
      { signal: controller.signal },
    );
    return () => controller.abort();
  }, [ref, enabled]);
}
