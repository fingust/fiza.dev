# CV & Portfolio

Personal CV and portfolio website. Every page is prerendered to static HTML at build time and served by nginx; there is no server-side code at runtime.

Live at [fiza.dev](https://fiza.dev).

## Tech stack

- React, TypeScript, Vite, React Router (framework mode)
- CSS Modules with design tokens
- Vitest + React Testing Library
- Oxlint, Prettier
- Docker + nginx

## Getting started

Requires Node 24 and, for the preview, Docker.

```sh
npm install
npm run dev
```

## Scripts

| Command                | Description                                           |
| ---------------------- | ----------------------------------------------------- |
| `npm run dev`          | Start the dev server                                  |
| `npm run build`        | Type-check and build to `build/client/`               |
| `npm run typecheck`    | Generate route types and type-check                   |
| `npm run preview`      | Build and serve the production image locally (Docker) |
| `npm run preview:stop` | Stop the preview                                      |
| `npm test`             | Run tests once                                        |
| `npm run test:watch`   | Run tests in watch mode                               |
| `npm run lint`         | Lint with Oxlint                                      |
| `npm run format`       | Format with Prettier                                  |
| `npm run format:check` | Check formatting                                      |

## Architecture

```
src/
├── app/        React Router: HTML shell, route config, layouts, pages
├── features/   Self-contained features (data, types, components)
└── shared/     Generic code: UI components, theme, icons, styles, hooks
scripts/        Build-time Node scripts (CSP generation)
docker/         nginx config and security headers
```

- **Layers:** `app` composes `features`, which build on `shared`. Each layer imports only from those below it, features don't import each other, and `app` reaches a feature only through its `index.ts`. Oxlint enforces these boundaries.
- **Pages** are route modules in `src/app/routes/`. They load a feature's data and pass it to its components as props.
- **UI components** in `shared/ui` follow Atomic Design (atoms, molecules, organisms, templates). Each component has its own folder with its styles, tests and an `index.ts`.
- **Rendering:** React Router prerenders every route at build time; the client then hydrates it and handles navigation in the browser.
- **Security:** the build generates a Content Security Policy that allows exactly the inline scripts it emitted (by hash). nginx serves it along with the other security headers.

## Docker

The image builds the site and serves it with nginx on port 8080.

```sh
docker compose up -d --build              # http://localhost:8080
PORT=3000 docker compose up -d --build    # http://localhost:3000
```
