import type { ReactNode, Ref } from 'react';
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
  return (
    <>
      <a href="#main" className={styles.skipLink}>
        Skip to content
      </a>

      <SiteHeader brand={brand} links={links} />

      <main ref={mainRef} id="main" tabIndex={-1} className={styles.main}>
        {children}
      </main>

      <SiteFooter owner={owner} />
    </>
  );
}
