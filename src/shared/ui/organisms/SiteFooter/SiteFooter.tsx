import { Container } from '@/shared/ui/atoms/Container';
import styles from './SiteFooter.module.css';

interface SiteFooterProps {
  owner: string;
}

export function SiteFooter({ owner }: SiteFooterProps) {
  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <p>© {owner}</p>
        <p>Built with React &amp; TypeScript</p>
      </Container>
    </footer>
  );
}
