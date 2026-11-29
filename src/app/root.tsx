import { type ReactNode, useEffect } from 'react';
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router';
import { pageMeta, profile } from '@/features/profile';
import { IconProvider } from '@/shared/icons';
import '@/shared/styles/global.css';
import type { Route } from './+types/root';

// Default for every page; a page's own `meta` export replaces it entirely.
export const meta: Route.MetaFunction = () => pageMeta({ description: profile.siteDescription });

/** HTML document shell for every page. React Router picks it up by the `Layout` export name. */
export function Layout({ children }: { children: ReactNode }) {
  return (
    // theme-init.js adds data-theme to <html> before React loads, so it won't match
    // the build-time HTML. `suppressHydrationWarning` tells React this mismatch is expected.
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#0277BD" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <script src="/theme-init.js" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  // Turns transitions on once hydration has settled. React's first render matches the
  // build-time HTML and then corrects itself, which shouldn't animate. Double
  // requestAnimationFrame ensures the corrected state is painted once with transitions still
  // off before they're turned on.
  useEffect(() => {
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => delete document.documentElement.dataset.preload);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <IconProvider>
      <Outlet />
    </IconProvider>
  );
}
