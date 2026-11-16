# CV & Portfolio

Personal CV and portfolio website.

## Tech stack

- React, TypeScript, Vite, React Router (framework mode)
- Vitest + React Testing Library
- Oxlint, Prettier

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

## Docker

The image builds the site and serves it with nginx on port 8080.

```sh
docker compose up -d --build              # http://localhost:8080
PORT=3000 docker compose up -d --build    # http://localhost:3000
```

## License

[GPL-3.0](LICENSE)
