import { Link } from 'react-router';
import { Container } from '@/shared/ui/atoms/Container';
import { NavItem } from '@/shared/ui/atoms/NavItem';
import { ThemeToggle } from '@/shared/ui/molecules/ThemeToggle';
import styles from './SiteHeader.module.css';

export interface SiteHeaderLink {
  to: string;
  label: string;
  /** Mark the link as current only on its exact path, not on nested ones. */
  end?: boolean;
}

interface SiteHeaderProps {
  brand: string;
  links: SiteHeaderLink[];
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export function SiteHeader({ brand, links }: SiteHeaderProps) {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <span className={styles.mark} aria-hidden="true">
            {initials(brand)}
          </span>
          {brand}
        </Link>

        <div className={styles.actions}>
          <nav aria-label="Main">
            <ul className={styles.list}>
              {links.map(({ to, label, end }) => (
                <li key={to}>
                  <NavItem to={to} end={end}>
                    {label}
                  </NavItem>
                </li>
              ))}
            </ul>
          </nav>

          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
