import { type RouteConfig, index, layout } from '@react-router/dev/routes';

// Paths are relative to src/app. Each route module is code-split automatically.
export default [layout('routes/main-layout.tsx', [index('routes/home.tsx')])] satisfies RouteConfig;
