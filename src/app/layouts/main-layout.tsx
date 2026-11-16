import { Outlet } from 'react-router';
import { MainTemplate } from '@/shared/ui/templates/MainTemplate';

/** Layout route: renders every page inside the main template. */
export default function MainLayout() {
  return (
    <MainTemplate>
      <Outlet />
    </MainTemplate>
  );
}
