# Cloudflare Pages deployment

1. Create a Direct Upload Pages project.
2. Upload the ZIP with `index.html` and `_worker.js` at the archive root.
3. Optionally bind a D1 database with variable name `DB`.
4. Add the variables and secrets in `docs/VARIABLES_REQUIRED.md`.
5. Redeploy and check `/api/health`, `/api/overview`, `/api/github/runs`, `/api/argocd/apps` and `/api/monitoring`.

Cloudflare Pages hosts the dashboard, API gateway, webhook receiver and optional D1 audit store. GitHub Actions, Helm, Kubernetes and Argo CD run in GitHub and cluster environments.
