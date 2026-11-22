import { cn } from '@/shared/lib/cn';
import { NavItem } from '@/shared/ui/atoms/NavItem';
import styles from './NavList.module.css';

export interface NavListLink {
  to: string;
  label: string;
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
      {links.map(({ to, label, end }) => (
        <li key={to}>
          <NavItem to={to} end={end} onClick={onNavigate}>
            {label}
          </NavItem>
        </li>
      ))}
    </ul>
  );
}
