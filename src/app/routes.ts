import { type RouteConfig, index, layout, route } from '@react-router/dev/routes';

// Paths are relative to src/app. Each route module is code-split automatically.
export default [
  layout('layouts/main-layout.tsx', [
    index('routes/home.tsx'),
    route('cv', 'routes/cv.tsx'),
    route('projects', 'routes/projects.tsx'),
    route('*', 'routes/not-found.tsx'),
  ]),
] satisfies RouteConfig;
