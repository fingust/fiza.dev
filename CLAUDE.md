# CLAUDE.md

Personal CV and portfolio site: React 19 + TypeScript, React Router 8 in framework mode, prerendered to static HTML and served by nginx in Docker.

## Commands

- `npm run dev`: dev server (client rendering; no CSP)
- `npm run build`: generate route types, type-check, prerender to `build/client/`, write `build/csp.conf`
- `npm run typecheck`: generate route types and type-check
- `npm run preview` / `preview:stop`: production image via Docker on `127.0.0.1:8080`
- `npm test`, `npm run lint` (Oxlint), `npm run format:check` (Prettier)
- Single test: `npx vitest run <path>` or `npx vitest run -t "<test name>"`

## Structure

- `src/app/`: React Router wiring. `root.tsx` is the HTML shell (`Layout` export) and providers; `routes.ts` is the route config.
- `src/app/routes/`: page route modules; each page is the route module (default export, plus `meta` etc.). Routes compose components and have no CSS of their own; layout and spacing belong in components.
- `src/app/layouts/`: layout route modules, named after the template they render (`main-layout.tsx` → `MainTemplate`).
- `src/features/<name>/`: feature code, imported only through its `index.ts`: `data/`, `lib/`, `types.ts`, and `components/` (one folder per component, as in `shared/ui`).
- `src/shared/`: code that doesn't depend on `app` or features (third-party libraries are fine). `ui/` follows Atomic Design (`atoms`, `molecules`, `organisms`, `templates`); `theme/`, `icons/` and `styles/` are modules. `hooks/` holds generic React hooks, one folder per hook (like components).
- `scripts/`: build-time Node scripts (run with Node 24's built-in TypeScript support).
- `docker/`: nginx config and security headers.

Adding a page: create the route module in `src/app/routes/` and register it in `routes.ts`. Static paths are prerendered automatically; routes with dynamic segments (`:slug`) must be added to `prerender` in `react-router.config.ts`. `/404` is prerendered for nginx's `error_page`; `__spa-fallback.html` is generated but unused.

Import boundaries are enforced by Oxlint: `shared` imports nothing above it, features don't import each other, and `app` uses features only through their `index.ts`.

## Conventions

- One folder per component: `Name.tsx`, `Name.module.css`, `Name.test.tsx` (when the component has behaviour to test) and an `index.ts` re-export. Never put code in `index.tsx`.
- `index.ts` files exist only per component folder and at module boundaries (features, `theme`, `icons`). No layer-level barrels (`atoms/index.ts`, `molecules/index.ts` etc.); import from the component folder, e.g. `@/shared/ui/molecules/ThemeToggle`.
- Aliases: `@/` → `src/`, `@public/` → `public/`.
- Styling: CSS Modules plus design tokens in `src/shared/styles/tokens.css`. Avoid the React `style` prop (the CSP blocks inline styles in prerendered HTML).
- Cascade layers (declared in `global.css`): `reset`, then `base` for global and shared default styles (element styles, text rhythm inside page content). Component CSS Modules stay unlayered, so they always override both.
- Feature components receive their data as props. Features own the data and how to get it (static data, fetch functions,...); routes decide when to load it (in a `loader` or `clientLoader`) and pass it in. Components stay reusable and easy to test with any data.
- Components don't set outer margins; the parent layout spaces them (centring with `margin-inline: auto` is fine).
- Pages wrap their top-level blocks in `Stack` (inside `Container`), which spaces them with `gap`. Don't space page blocks with selectors that guess at the markup (`section + section`, `header:has(...)`).
- Text in page content (`p`, `li`, `dd`) has a capped line length for readability. Components that use lists for layout (grids, timelines) opt out with `max-width: none` on their items.
- Icons: `lucide-react`; defaults (size, stroke) come from `IconProvider`. Brand logos lucide doesn't ship live in `shared/icons`, with lucide's `size` and `color` props.
- Hover styles go inside `@media (hover: hover)`; on touch screens a tap would otherwise leave them stuck on.
- Accessible widgets (tooltips, dialogs etc.): use `react-aria-components` rather than building them by hand.
- Comments describe the general rule; don't name specific pages, routes or features' uses as examples.
- Add abstractions and dependencies when a real second use appears, not in advance.
- Props are a named `NameProps` interface above the component, not an inline type.
- Boolean state is named `isX` / `hasX` (e.g. `isOpen`).
- Tests: Vitest + Testing Library next to the code. Generic browser state (`localStorage`) is reset in `src/test/setup.ts`; feature-specific state is reset in that feature's tests. Avoid change-detector tests that only repeat config values.

## Gotchas

- **Prerendering:** every page is rendered in Node at build time. Don't touch `window`, `document` or `localStorage` during render (component body, `useState` initializers, module top level); use effects, event handlers or `useSyncExternalStore` with a server snapshot. The first client render must match the prerendered HTML.
- **Theme:** `<html data-theme>` is the source of truth. `public/theme-init.js` sets it before first paint (hence `suppressHydrationWarning` on `<html>`), and `theme-store.ts` reads and updates it. The storage key is duplicated in `theme-init.js`; a test guards it.
- **CSP:** `scripts/generate-csp.ts` runs in the `buildEnd` hook and allows exactly the build's inline scripts by hash. New external origins (fonts, analytics, embeds, APIs), inline styles or HTML changes after the build need policy updates. Check the browser console under `npm run preview`.
- **Dependencies:** `isbot` must stay in `dependencies`. React Router's build re-adds it and runs `npm install` otherwise.
- **Route types** come from React Router typegen: `import type { Route } from './+types/<route>'` (generated into `.react-router/types/`, git-ignored). `dev` regenerates them automatically; otherwise run `npm run typecheck`.
- **Page transitions:** `MainTemplate` wraps the page in React's `<ViewTransition>`, which animates only updates made inside a React transition. React Router already runs navigations inside a transition. Any other state change that should animate with a navigation (e.g. closing a menu) must use `startTransition` too, or it's applied on its own before the animation starts.
- **Transitions on load:** `theme-init.js` sets `data-preload` and `root.tsx` removes it after hydration; until then CSS transitions are off, so state corrected after hydration doesn't animate. New transitions need no extra guard.
- **Smooth scrolling** is on for `html` but off during view transitions (`:active-view-transition`), so in-page links glide while page changes jump straight to the top. Don't move `scroll-behavior` elsewhere without keeping that override.
- **Vitest** runs without the React Router Vite plugin (`plugins: process.env.VITEST ? [] : [reactRouter()]`).
- **nginx:** `add_header` in a `location` drops server-level headers, so every location includes `security-headers.conf`. HSTS belongs on the TLS-terminating reverse proxy, not here.

## Workflow

- Work in small, functional commits: each one builds, lints and passes tests on its own.
- Build outside-in: wire a feature onto the page first, then add behaviour, styling and tests in follow-up commits.
- Claude stages and explains the changes; the user reviews and commits. Don't run `git commit` unless asked.
- Verify the staged snapshot in isolation (`git checkout-index` into a scratch dir) before calling a commit ready.
- Docs (README etc.) describe the current state only; no roadmaps or TODO sections.
