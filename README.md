# Roberto DevOps Platform

An enterprise continuous-delivery command center and implementation blueprint built around GitHub Actions, Helm and Argo CD.

## Runtime capabilities

- Real GitHub workflow-run and release data through a server-side Cloudflare Worker.
- Real Argo CD application sync, health, revision and destination data when its API is configured.
- HTTP health probes for the deployed application and metrics endpoint.
- GitHub webhook verification with HMAC SHA-256 and optional D1 delivery-event persistence.
- Protected workflow dispatch endpoint for administrative automation.
- Responsive IT Command interface for laptop, tablet and mobile.

## Delivery blueprint

- Build, lint, test and static validation.
- CodeQL and Trivy security scanning.
- Immutable container image with SBOM, provenance and artifact attestation.
- Helm lint, render, package and OCI publication.
- GitOps desired-state promotion to a separate repository.
- Argo CD automated reconciliation with prune, self-heal and retry.
- Protected rollback workflow with environment approval and health verification.
- ServiceMonitor and PrometheusRule resources for production monitoring.

## Uploaded source trees

The uploaded GitHub Actions Runner, Helm and Argo CD source trees are preserved in `developer-source/full-upstream/` as a checksummed split `tar.zst` bundle. They are reference source and are not executed inside Cloudflare Pages.
