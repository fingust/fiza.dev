import type { Config } from '@react-router/dev/config';

export default {
  appDirectory: 'src/app',
  // No runtime server: every page is rendered to static HTML at build time.
  ssr: false,
  // All static routes, plus /404 (rendered by the `*` route) for the web server's 404 page.
  prerender: ({ getStaticPaths }) => [...getStaticPaths(), '/404'],
} satisfies Config;
