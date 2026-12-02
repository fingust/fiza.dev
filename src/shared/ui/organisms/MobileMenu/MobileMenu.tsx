import { Menu, X } from 'lucide-react';
import {
  type FocusEvent,
  type KeyboardEvent,
  startTransition,
  useId,
  useRef,
  useState,
} from 'react';
import { useClickOutside } from '@/shared/hooks/useClickOutside';
import { useHiddenOnResize } from '@/shared/hooks/useHiddenOnResize';
import { Container } from '@/shared/ui/atoms/Container';
import { IconButton } from '@/shared/ui/atoms/IconButton';
import { IconSwap } from '@/shared/ui/atoms/IconSwap';
import { Tooltip } from '@/shared/ui/atoms/Tooltip';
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
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const label = isOpen ? 'Close menu' : 'Open menu';

  const close = () => setIsOpen(false);

  useClickOutside(rootRef, close, isOpen);
  useHiddenOnResize(rootRef, close, isOpen);

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    // Escape, while focus is in the menu, closes it and returns focus to its button.
    if (isOpen && event.key === 'Escape') {
      close();
      buttonRef.current?.focus();
    }
  };

  // Moving focus out of the menu closes it.
  const onBlur = (event: FocusEvent<HTMLElement>) => {
    const next = event.relatedTarget;
    if (isOpen && next && !event.currentTarget.contains(next)) close();
  };

  return (
    <div
      ref={rootRef}
      className={className}
      role="presentation"
      onKeyDown={onKeyDown}
      onBlur={onBlur}
    >
      <Tooltip content={label}>
        <IconButton
          ref={buttonRef}
          label={label}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((wasOpen) => !wasOpen)}
        >
          <IconSwap first={<Menu />} second={<X />} isSwapped={isOpen} />
        </IconButton>
      </Tooltip>

      <nav id={panelId} aria-label="Main" className={styles.panel} hidden={!isOpen}>
        <Container>
          {/* Close in the same transition as the navigation, so both animate as one update. */}
          <NavList links={links} direction="column" onNavigate={() => startTransition(close)} />
        </Container>
      </nav>
    </div>
  );
}
