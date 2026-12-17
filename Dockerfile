# syntax=docker/dockerfile:1

# 1. Build the static site (also writes build/csp.conf).
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# 2. Serve it with nginx (mainline branch; unprivileged image: runs as non-root, listens on 8080).
FROM nginxinc/nginx-unprivileged:1.31-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY docker/security-headers.conf /etc/nginx/security-headers.conf
COPY --from=build /app/build/csp.conf /etc/nginx/csp.conf
COPY --from=build /app/build/client /usr/share/nginx/html
EXPOSE 8080
