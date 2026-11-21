import { Outlet } from 'react-router';
import { profile } from '@/features/profile';
import type { SiteHeaderLink } from '@/shared/ui/organisms/SiteHeader';
import { MainTemplate } from '@/shared/ui/templates/MainTemplate';

const navLinks: SiteHeaderLink[] = [
  { to: '/', label: 'Home' },
  { to: '/cv', label: 'CV' },
  { to: '/projects', label: 'Projects' },
];

/** Layout route: renders every page inside the main template. */
export default function MainLayout() {
  return (
    <MainTemplate brand={profile.name} links={navLinks} owner={profile.name}>
      <Outlet />
    </MainTemplate>
  );
}
