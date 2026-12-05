import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';
import { NavItem } from '@/shared/ui/atoms/NavItem';
import styles from './NavList.module.css';

export interface NavListLink {
  to: string;
  label: string;
  icon?: ReactNode;
  /** Only highlight on this exact path; by default, sub-paths like `/section/item` also highlight it. */
  end?: boolean;
}

interface NavListProps {
  links: NavListLink[];
  direction?: 'row' | 'column';
  /** Called when a link is chosen. */
  onNavigate?: () => void;
}

/** List of navigation links. */
export function NavList({ links, direction = 'row', onNavigate }: NavListProps) {
  return (
    <ul className={cn(styles.list, direction === 'column' && styles.column)}>
      {links.map(({ to, label, icon, end }) => (
        <li key={to}>
          <NavItem to={to} end={end} icon={icon} onClick={onNavigate}>
            {label}
          </NavItem>
        </li>
      ))}
    </ul>
  );
}
