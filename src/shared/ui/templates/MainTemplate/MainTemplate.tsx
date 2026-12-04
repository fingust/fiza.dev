import { type ReactNode, type Ref, ViewTransition } from 'react';
import { useLocation } from 'react-router';
import { SiteFooter } from '@/shared/ui/organisms/SiteFooter';
import type { NavListLink } from '@/shared/ui/molecules/NavList';
import { SiteHeader } from '@/shared/ui/organisms/SiteHeader';
import styles from './MainTemplate.module.css';

interface MainTemplateProps {
  /** Site name shown in the header. */
  brand: string;
  links: NavListLink[];
  /** Name shown in the footer. */
  owner: string;
  mainRef?: Ref<HTMLElement>;
  children: ReactNode;
}

/** Page frame shared by the whole site; the page content goes in `children`. */
export function MainTemplate({ brand, links, owner, mainRef, children }: MainTemplateProps) {
  const { pathname } = useLocation();

  return (
    <>
      <a href="#main" className={styles.skipLink}>
        Skip to content
      </a>

      <SiteHeader brand={brand} links={links} className={styles.header} />

      <main ref={mainRef} id="main" tabIndex={-1} className={styles.main}>
        <ViewTransition key={pathname} name="page" update="none">
          <div>{children}</div>
        </ViewTransition>
      </main>

      <SiteFooter owner={owner} className={styles.footer} />
    </>
  );
}
