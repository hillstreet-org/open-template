# HillStreet Open Template

A reusable, free-tier-first engineering baseline for eligible general-purpose HillStreet repositories.

This repository is a **GitHub template**, not an application. Create a new repository from it, replace the example project metadata, then enable only the integrations and deployment targets the project actually uses.

## Included

- Node.js 22 baseline with a deterministic, dependency-free validation/test harness.
- Development → staging → production (main) promotion model.
- CI validation, security scanning, Dependabot, and controlled autofix.
- Conditional auto-merge after CI and AI AgenTeam approval labels.
- Cloudflare Workers deployment workflow, disabled by default.
- Cloudflare Agents SDK and Workers AI reference configuration.
- Docker build, immutable SHA/version tags, Docker Hub overview synchronization.
- Release Please semantic versioning and changelog workflow.
- Sentry release/deployment registration.
- Linear, Notion, GitBook, and AI AgenTeam integration guidance.
- Secrets, permissions, operations, and rollback documentation.

## First 15 minutes

1. Select **Use this template → Create a new repository**.
2. Choose the target organization and repository name.
3. Edit `project.config.json`, `package.json`, and this README.
4. Create `develop` and `staging` from `main` by running **Actions → Bootstrap branches**.
5. Configure branch rules and labels using the supplied workflows.
6. Add only the secrets required by the selected runtime/integrations.
7. Install/authorize AI AgenTeam on the target organization and repository.
8. Open a small pull request and verify the full CI and review lifecycle before enabling automatic promotion.

## Branch contract

| Branch | Purpose | Deployment |
|---|---|---|
| `feature/*`, `fix/*` | Isolated development | Preview only |
| `develop` | Integrated development | Development/preview |
| `staging` | Release candidate | Staging |
| `main` | Production source of truth | Production |

Do not push directly to `main`. Promote the same reviewed source tree through pull requests. Production promotion requires a successful staging acceptance workflow and the AI AgenTeam approval label.

## Free-tier policy

- No paid service is required by the repository template itself.
- GitHub Actions is used with public-repository workflows and standard hosted runners.
- Cloudflare, Docker Hub, Sentry, Linear, Notion, and GitBook integrations are optional and depend on each provider's current free-plan limits.
- Deployment and container publishing are disabled until the project is configured and required secrets exist.
- No paid fallback, automatic upgrade, or unapproved purchase is permitted.

Free plans have quotas and provider terms can change. See [Free-tier policy](docs/free-tier-policy.md).

## Documentation

- [Architecture](docs/architecture.md)
- [Branching, CI and releases](docs/branching-and-release.md)
- [Integrations](docs/integrations.md)
- [Cloudflare AI Agents](docs/cloudflare-agents.md)
- [Secrets and permissions](docs/secrets-and-permissions.md)
- [Operations and rollback](docs/operations-runbook.md)
- [Contributing](CONTRIBUTING.md)
- [Security policy](SECURITY.md)

## Status

This template provides reusable automation and configuration. It does not silently provision external accounts, issue API tokens, create paid resources, or enable production deployment. External integrations become operational only after the owner configures the required app installation, secrets, environment variables, and provider-side settings.
