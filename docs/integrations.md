# Integrations

Integrations are optional adapters. The template does not create duplicate provider projects, pages, workspaces, or accounts. Connect an existing canonical resource where possible and enable each `project.config.json` flag only after that integration is configured.

## GitHub and AI AgenTeam

Install the AI AgenTeam GitHub App on the target organization/repository. Configure repository Actions variables:
- `AI_AGENTEAM_APP_ID`: numeric GitHub App ID for the review app.
- `AI_AGENTEAM_CHECK_NAME`: exact successful check-run name emitted by that app.

The app must publish a successful check for the exact PR head commit and apply the `ai-agenteam-approved` label only after review completes. The `AI AgenTeam Approval Gate` verifies both conditions. Branch protection requires its `ai-agenteam-approval` check. A label alone is not sufficient.

Configure `AUTOMATION_TOKEN` as a GitHub App installation token or fine-grained token with contents, pull requests, checks, and workflows permissions. The workflows use this token for PR creation/merge so GitHub events can trigger downstream CI and deployment. Do not substitute `GITHUB_TOKEN` for this cross-workflow token because GitHub suppresses most workflow events created by GITHUB_TOKEN.

## Linear

Prefer Linear's native GitHub integration. Connect the intended workspace and map repository branches, commits, and pull requests to issue identifiers. Keep one canonical Linear issue per work unit; do not mirror every comment/status into duplicate systems.

## Sentry

Use the existing Sentry organization/project if one already represents the service. Configure `SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, and `SENTRY_PROJECT` as GitHub Actions secrets. The release workflow registers a release and production deployment. Add the Sentry SDK to the application separately and use environment-specific DSNs; never expose auth tokens to client bundles.

## Notion

Use the existing Notion project home page as the internal source for architecture decisions, operating procedures, and incident records. Link the repository and Linear project. Keep private evidence, personal data, client records, and secrets outside the public repository. Use a scoped Notion integration only when a real page/database ID and schema are selected; this template does not invent or write to a workspace.

## GitBook

Use the repository's `docs/` directory as the source for published technical documentation. Configure GitBook Git Sync against the intended GitHub repository and prefer PR-based sync. Reuse the canonical project space rather than creating duplicates. Keep private runbooks and client evidence out of public docs.

## Docker Hub

Configure `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN`, and `DOCKERHUB_REPOSITORY` as GitHub Actions secrets. Use a dedicated least-privilege access token. The release workflow publishes only when `containers.enabled=true` and a Dockerfile exists. It publishes version and immutable SHA tags; a manual historical-tag publish does not move `latest`. The overview is synchronized from `DOCKERHUB_README.md`.

## Cloudflare

Use the existing Cloudflare account and canonical zone. Configure separate staging and production environments and scoped API tokens. The example uses Workers, Durable Objects, D1, and KV. R2 is optional and remains disabled by default. Deployment remains disabled until the owner configures resources and health checks.

## Connection and cost policy

- Reuse one canonical provider resource per project/environment.
- Do not create duplicates or migrate/delete existing resources during template bootstrap.
- No integration may auto-upgrade a plan, purchase usage, or silently fall back to a paid service.
- Use least-privilege credentials and environment-scoped secrets.
- Treat provider free quotas as hard limits, not unlimited capacity.
