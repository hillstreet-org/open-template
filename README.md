# HillStreet Open Template

A reusable, free-tier-first engineering baseline for eligible general-purpose HillStreet repositories. It is a GitHub template, not a deployed application.

## Included

- Node.js 22 starter service with HTTP health endpoint and automated unit/integration tests.
- Project manifest validation and CI test harness.
- `feature/*` → `develop` → `staging` → `main` promotion model.
- Required CI, CodeQL, and AI AgenTeam approval-gate checks.
- Fail-closed AI review and conditional squash auto-merge.
- Manual deterministic autofix with bounded retries.
- One-shot repository, branch, label, and protection bootstrap workflow.
- Docker build and health smoke test in CI; Docker Hub publishing only on configured releases.
- Release Please versioning, changelog, and optional Sentry release registration.
- Cloudflare Workers, Durable Objects, D1, KV, Workers AI, domain-routing, and optional R2 examples.
- Integration instructions for Linear, Sentry, Notion, GitBook, Docker Hub, Cloudflare, and AI AgenTeam.

## Create a project from this template

1. Select **Use this template → Create a new repository**.
2. Enable GitHub Actions in the new repository if workflows are initially disabled.
3. Edit `README.md`, `project.config.json`, `package.json`, and the starter service.
4. Add the required `AUTOMATION_TOKEN` and `GH_ADMIN_TOKEN` secrets.
5. Install AI AgenTeam and set `AI_AGENTEAM_APP_ID` and `AI_AGENTEAM_CHECK_NAME` repository variables.
6. Run **Actions → Setup template repository**.
7. Follow [New Repository Onboarding](docs/template-onboarding.md).

## Branch contract

| Branch | Purpose |
|---|---|
| `feature/*`, `fix/*` | Isolated changes |
| `develop` | Integrated development |
| `staging` | Release candidate and smoke testing |
| `main` | Production source of truth |

Do not push directly to protected branches. Promotion uses reviewed pull requests. The AI approval gate verifies both the AI AgenTeam check-run and its approval label for the current PR head SHA.

## Zero-cost and safety defaults

- Deployment is disabled in `project.config.json`.
- Docker Hub publishing is disabled.
- R2 object storage is optional and commented out.
- No paid fallback, automatic plan upgrade, or unapproved purchase is permitted.
- CI builds and smoke-tests the example container but never publishes it.
- External integrations are not provisioned automatically; reuse existing canonical provider resources.
- No production DNS, database, storage, or account resources are changed by template bootstrap.

Free plans have quotas and provider terms can change. Treat quotas as hard limits. See [Free-tier policy](docs/free-tier-policy.md).

## Verification commands

```sh
npm ci
npm run test:all
npm run lint --if-present
npm run typecheck --if-present
npm run build --if-present
docker build -t local/open-template .
docker run --rm -p 3000:3000 local/open-template
```

Health endpoint: `GET /health`.

## Documentation

- [New repository onboarding](docs/template-onboarding.md)
- [Architecture](docs/architecture.md)
- [Branching, CI and releases](docs/branching-and-release.md)
- [Integrations](docs/integrations.md)
- [Cloudflare Workers and AI Agents](docs/cloudflare-agents.md)
- [Secrets and permissions](docs/secrets-and-permissions.md)
- [Operations and rollback](docs/operations-runbook.md)
- [Free-tier policy](docs/free-tier-policy.md)
- [Contributing](CONTRIBUTING.md)
- [Security policy](SECURITY.md)

## External setup boundary

This repository contains reusable workflows and configuration. It does not silently create external accounts, issue credentials, provision paid resources, or enable production deployment. Integrations become operational only after the owner installs the provider app, configures the required credentials and identifiers, and verifies a staging run.
