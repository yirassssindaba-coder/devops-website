# Variables, secrets and bindings

## Plaintext variables

- `GITHUB_OWNER` — repository owner, for example `yirassssindaba-coder`.
- `GITHUB_REPO` — repository name to monitor.
- `ARGOCD_BASE_URL` — public HTTPS base URL of the Argo CD API.
- `APPLICATION_HEALTH_URL` — safe public application health endpoint.
- `METRICS_HEALTH_URL` — safe public monitoring health endpoint.

## Secrets

- `GITHUB_TOKEN` — fine-grained token. Use Actions read and Contents read for dashboard data; Actions write is needed only for workflow dispatch.
- `ARGOCD_TOKEN` — Argo CD API token with read access to applications.
- `GITHUB_WEBHOOK_SECRET` — shared secret used to verify `X-Hub-Signature-256`.
- `DEVOPS_ADMIN_TOKEN` — protects `POST /api/actions/dispatch`.

## Optional D1 binding

- Type: D1 database
- Variable name: `DB`

Never put credentials in browser JavaScript, ZIP source, URLs, screenshots, README files or Git history.
