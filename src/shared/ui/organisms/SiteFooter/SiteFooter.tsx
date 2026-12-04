import { cn } from '@/shared/lib/cn';
import { Container } from '@/shared/ui/atoms/Container';
import styles from './SiteFooter.module.css';

interface SiteFooterProps {
  owner: string;
  className?: string;
}

export function SiteFooter({ owner, className }: SiteFooterProps) {
  return (
    <footer className={cn(styles.footer, className)}>
      <Container className={styles.inner}>
        <p>© {owner}</p>
        <p>Built with React &amp; TypeScript</p>
      </Container>
    </footer>
  );
}
