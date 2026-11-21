import type { ReactNode } from 'react';
import { SiteFooter } from '@/shared/ui/organisms/SiteFooter';
import { SiteHeader, type SiteHeaderLink } from '@/shared/ui/organisms/SiteHeader';

interface MainTemplateProps {
  /** Site name shown in the header. */
  brand: string;
  links: SiteHeaderLink[];
  /** Name shown in the footer. */
  owner: string;
  children: ReactNode;
}

/** Page frame shared by the whole site; the page content goes in `children`. */
export function MainTemplate({ brand, links, owner, children }: MainTemplateProps) {
  return (
    <>
      <SiteHeader brand={brand} links={links} />
      <main>{children}</main>
      <SiteFooter owner={owner} />
    </>
  );
}
