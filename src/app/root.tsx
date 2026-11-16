import { LucideProvider } from 'lucide-react';
import type { ReactNode } from 'react';
import { Links, Meta, Outlet, Scripts, ScrollRestoration, type MetaFunction } from 'react-router';
import '@/shared/styles/global.css';

export const meta: MetaFunction = () => [
  { title: 'My Name · Software Engineer' },
  {
    name: 'description',
    content: 'Software Engineer specialising in Angular and React. CV and project portfolio.',
  },
];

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
  return (
    // App-wide icon defaults; individual icons override only when needed.
    <LucideProvider size={20} strokeWidth={1.75}>
      <Outlet />
    </LucideProvider>
  );
}
