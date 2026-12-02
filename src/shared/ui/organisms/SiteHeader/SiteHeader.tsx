import { Link } from 'react-router';
import { cn } from '@/shared/lib/cn';
import { Container } from '@/shared/ui/atoms/Container';
import { NavList, type NavListLink } from '@/shared/ui/molecules/NavList';
import { ThemeToggle } from '@/shared/ui/molecules/ThemeToggle';
import { MobileMenu } from '@/shared/ui/organisms/MobileMenu';
import styles from './SiteHeader.module.css';

interface SiteHeaderProps {
  brand: string;
  links: NavListLink[];
  className?: string;
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export function SiteHeader({ brand, links, className }: SiteHeaderProps) {
  return (
    <header className={cn(styles.header, className)}>
      <Container className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <span className={styles.mark} aria-hidden="true">
            {initials(brand)}
          </span>
          {brand}
        </Link>

        <div className={styles.actions}>
          <nav aria-label="Main" className={styles.nav}>
            <NavList links={links} />
          </nav>

          <ThemeToggle />

          <MobileMenu links={links} className={styles.mobileMenu} />
        </div>
      </Container>
    </header>
  );
}
