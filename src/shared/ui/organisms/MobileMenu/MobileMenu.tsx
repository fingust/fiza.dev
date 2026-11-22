import { Menu, X } from 'lucide-react';
import { type FocusEvent, type KeyboardEvent, useId, useRef, useState } from 'react';
import { useClickOutside } from '@/shared/hooks/useClickOutside';
import { useHiddenOnResize } from '@/shared/hooks/useHiddenOnResize';
import { Container } from '@/shared/ui/atoms/Container';
import { NavList, type NavListLink } from '@/shared/ui/molecules/NavList';
import styles from './MobileMenu.module.css';

interface MobileMenuProps {
  links: NavListLink[];
  className?: string;
}

/**
 * Menu button with a nav panel that opens below its container, at the container's full
 * width. Place it inside a positioned element (e.g. a sticky header).
 */
export function MobileMenu({ links, className }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const close = () => setOpen(false);

  useClickOutside(rootRef, close, open);
  useHiddenOnResize(rootRef, close, open);

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    // Escape, while focus is in the menu, closes it and returns focus to its button.
    if (open && event.key === 'Escape') {
      close();
      buttonRef.current?.focus();
    }
  };

  // Moving focus out of the menu closes it.
  const onBlur = (event: FocusEvent<HTMLElement>) => {
    const next = event.relatedTarget;
    if (open && next && !event.currentTarget.contains(next)) close();
  };

  return (
    <div
      ref={rootRef}
      className={className}
      role="presentation"
      onKeyDown={onKeyDown}
      onBlur={onBlur}
    >
      <button
        ref={buttonRef}
        type="button"
        className={styles.button}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav id={panelId} aria-label="Main" className={styles.panel} hidden={!open}>
        <Container>
          <NavList links={links} direction="column" onNavigate={close} />
        </Container>
      </nav>
    </div>
  );
}
