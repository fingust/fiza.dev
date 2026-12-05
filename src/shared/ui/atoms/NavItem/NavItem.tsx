import type { ReactNode } from 'react';
import { NavLink, type NavLinkProps } from 'react-router';
import { cn } from '@/shared/lib/cn';
import styles from './NavItem.module.css';

export interface NavItemProps extends Omit<NavLinkProps, 'className' | 'children'> {
  children: ReactNode;
  icon?: ReactNode;
}

/** Styled NavLink; the active one gets aria-current="page" and a gradient underline. */
export function NavItem({ children, icon, ...props }: NavItemProps) {
  return (
    <NavLink {...props} className={({ isActive }) => cn(styles.link, isActive && styles.active)}>
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className={styles.label}>{children}</span>
    </NavLink>
  );
}
