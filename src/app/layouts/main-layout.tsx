import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import { profile } from '@/features/profile';
import type { NavListLink } from '@/shared/ui/molecules/NavList';
import { MainTemplate } from '@/shared/ui/templates/MainTemplate';

const navLinks: NavListLink[] = [
  { to: '/', label: 'Home' },
  { to: '/cv', label: 'CV' },
  { to: '/projects', label: 'Projects' },
];

/** Layout route: renders every page inside the main template. */
export default function MainLayout() {
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const previousPathname = useRef(pathname);

  // Client-side navigation leaves focus on the clicked link; move it to the new content.
  // Comparing paths skips the first render (also with StrictMode's double effects).
  useEffect(() => {
    if (pathname === previousPathname.current) return;
    previousPathname.current = pathname;
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <MainTemplate brand={profile.name} links={navLinks} owner={profile.name} mainRef={mainRef}>
      <Outlet />
    </MainTemplate>
  );
}
