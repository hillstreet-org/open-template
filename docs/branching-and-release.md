# Branching, CI and Release Lifecycle

## Branch contract

- `feature/*` and `fix/*`: isolated work branches.
- `develop`: integrated development.
- `staging`: release candidate and staging acceptance.
- `main`: production source of truth.

## Promotion

1. Feature/fix PR → `develop`; CI, CodeQL, AI AgenTeam approval, and branch rules run.
2. Successful CI on `develop` creates/updates a promotion PR → `staging`.
3. The promotion PR follows the same CI and AI review gates.
4. A merge to `staging` deploys the configured staging Worker if deployment is enabled.
5. Staging acceptance probes the configured smoke-test URL.
6. Only successful staging acceptance creates a promotion PR → `main`.
7. Production PR requires CI, CodeQL, AI AgenTeam approval, and main branch protection.
8. A merge to `main` deploys production and records the Sentry release/deployment when configured.

Promote the same reviewed source tree through PRs. Do not rebuild a different source revision for production. Record the exact commit SHA and container digest in each release.

## Required GitHub checks

- `validate`: configuration validation, unit/integration tests, dependency audit, Docker build and container health smoke test.
- `CodeQL`: static security analysis.
- `ai-agenteam-approval`: verifies the configured AI AgenTeam app check and approval label for the exact PR head SHA.

Branch protection requires all three checks. The AI app check name and app ID are configured as repository Actions variables.

## Automation credentials

Promotion PR creation and auto-merge use `AUTOMATION_TOKEN`, a GitHub App installation token or fine-grained token with least-privilege write access. This is required because workflows created with the default `GITHUB_TOKEN` generally do not trigger downstream workflow events. Branch protection bootstrap uses a separate `GH_ADMIN_TOKEN`.

## Auto-merge policy

Auto-merge requires:
- `automerge` label.
- `ai-agenteam-approved` label.
- Successful `validate`, `CodeQL`, and `ai-agenteam-approval` checks on the current PR head SHA.
- No outstanding change-request review.
- A mergeable PR state.

The auto-merge workflow refuses to merge when AI AgenTeam app variables are missing or its check is not successful.

## Autofix policy

Autofix is manual-dispatch only. It runs repository-provided deterministic fix scripts on a non-production branch and opens a PR. It never pushes to `main`, bypasses CI, or executes untrusted PR code with privileged credentials. Maximum identical repair attempts: three.

## Versioning

Use Conventional Commits. Release Please creates a release PR, changelog, semantic version tag, and GitHub Release. Container images receive semantic-version and full-commit-SHA tags. Manual publication of an older release must not move the `latest` tag.
