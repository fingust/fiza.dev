import { NavLink, type NavLinkProps } from 'react-router';
import { cn } from '@/shared/lib/cn';
import styles from './NavItem.module.css';

export type NavItemProps = Omit<NavLinkProps, 'className'>;

/** Styled NavLink; the active one gets aria-current="page" and a gradient underline. */
export function NavItem(props: NavItemProps) {
  return (
    <NavLink {...props} className={({ isActive }) => cn(styles.link, isActive && styles.active)} />
  );
}
