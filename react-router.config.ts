import type { Config } from '@react-router/dev/config';

export default {
  appDirectory: 'src/app',
  // Client-only app (no runtime server); the build emits static files.
  ssr: false,
} satisfies Config;
