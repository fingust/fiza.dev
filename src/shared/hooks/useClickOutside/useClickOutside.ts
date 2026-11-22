import { type RefObject, useEffect, useEffectEvent } from 'react';

/** Calls `onOutside` when the pointer goes down outside the `ref` element, while `enabled`. */
export function useClickOutside(
  ref: RefObject<HTMLElement | null>,
  onOutside: () => void,
  enabled = true,
) {
  const handleOutside = useEffectEvent(onOutside);

  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    // Capture phase, so it runs even if another handler stops the event from bubbling.
    document.addEventListener(
      'pointerdown',
      (event) => {
        if (ref.current && !ref.current.contains(event.target as Node)) handleOutside();
      },
      { capture: true, signal: controller.signal },
    );
    return () => controller.abort();
  }, [ref, enabled]);
}
