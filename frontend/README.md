# Toolvance frontend

Nx workspace (Angular 22, SSR). See the [root README](../README.md) and [docs/architecture.md](../docs/architecture.md).

- `npm start` : public site on http://localhost:4200 (proxies `/api` to Django on :8000)
- `npm run start:admin` : admin dashboard on http://localhost:4300/admin/
- `npx nx run-many -t lint test build`
