# Toolvance frontend — Nx workspace (main SSR app + admin SPA)
# Targets:
#   ssr   -> Node server for the public site (prerendered pages + on-demand SSR)
#   edge  -> Nginx (HTTP, behind the host proxy): site, api.* and admin.*

FROM node:24-alpine AS build
WORKDIR /workspace
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ENV NX_DAEMON=false NX_NO_CLOUD=true
RUN npx nx run-many -t build -p main admin --configuration=production

FROM node:24-alpine AS ssr
WORKDIR /app
ENV NODE_ENV=production PORT=4000
COPY --from=build /workspace/dist/apps/main ./dist
USER node
EXPOSE 4000
CMD ["node", "dist/server/server.mjs"]

FROM nginx:1.29-alpine AS edge
COPY --from=build /workspace/dist/apps/admin/browser /usr/share/nginx/admin
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY deploy/admin-access.conf /etc/nginx/admin-access.conf
EXPOSE 80
