# syntax=docker/dockerfile:1

# ---------------------------------------------------------------- deps -------
FROM node:22-alpine AS deps
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# ---------------------------------------------------------------- lint -------
# La stage de build hereda de esta, igual que en los Dockerfiles de Go: si el
# lint falla, la imagen no puede llegar a existir.
FROM deps AS lint
RUN npm run lint

# ---------------------------------------------------------------- build ------
# `npm run build` es `astro check && astro build`: el typecheck también es un gate.
FROM lint AS build

ARG VITE_APP_NAME=Portfolio
ENV VITE_APP_NAME=${VITE_APP_NAME}
# Dominio canónico (canonical, og:url, sitemap, robots). Va dentro del bundle.
ARG SITE_URL=https://edqs.online
ENV SITE_URL=${SITE_URL}

RUN npm run build && npm prune --omit=dev

# ---------------------------------------------------------------- serve ------
# Servidor SSR de Astro (adaptador Node standalone). Sirve también los
# estáticos de dist/client; /api, /graphql y /media los sigue enrutando el
# nginx edge (ver CONTRACTS.md §2).
FROM node:22-alpine
WORKDIR /app

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=8080 \
    API_INTERNAL_URL=http://gateway:8080

COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist

# Usuario sin privilegios de la imagen oficial (uid/gid 1000, numérico para
# que `runAsNonRoot` de Kubernetes pueda verificarlo).
USER 1000:1000
EXPOSE 8080

HEALTHCHECK --interval=15s --timeout=3s --retries=3 --start-period=5s \
  CMD wget -qO- http://127.0.0.1:8080/robots.txt >/dev/null 2>&1 || exit 1

CMD ["node", "./dist/server/entry.mjs"]
