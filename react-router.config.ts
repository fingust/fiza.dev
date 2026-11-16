import { join } from 'node:path';
import type { Config } from '@react-router/dev/config';
import { generateCsp } from './scripts/generate-csp.ts';

export default {
  appDirectory: 'src/app',
  // No runtime server: every page is rendered to static HTML at build time.
  ssr: false,
  // All static routes, plus /404 (rendered by the `*` route) for the web server's 404 page.
  prerender: ({ getStaticPaths }) => [...getStaticPaths(), '/404'],
  // Runs after prerendering: writes the CSP for nginx next to the client build.
  buildEnd: async ({ reactRouterConfig: { buildDirectory } }) => {
    await generateCsp(join(buildDirectory, 'client'), join(buildDirectory, 'csp.conf'));
  },
} satisfies Config;
