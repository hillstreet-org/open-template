# Branching, CI and Release Lifecycle

## Branches

- `feature/*` and `fix/*`: isolated changes.
- `develop`: integrated development.
- `staging`: release candidate and staging deployment.
- `main`: production source of truth.

## Flow

1. Feature/fix PR → `develop`; CI and review run.
2. Successful CI on `develop` creates/updates a promotion PR → `staging`.
3. The staging PR is eligible for auto-merge only after the CI checks and AI AgenTeam approval signal pass.
4. A push to `staging` deploys the staging environment when Cloudflare is enabled.
5. Staging acceptance probes the configured staging health URL.
6. Only a successful staging acceptance creates a promotion PR → `main`.
7. The production PR requires CI, AI AgenTeam approval, and all required branch rules.
8. A merge to `main` deploys production and records the Sentry release/deployment when configured.

The tested source tree is promoted through PRs; do not rebuild a different source revision for production. Record the exact commit SHA and container digest in the release.

## Auto-merge policy

Auto-merge is not unconditional. It requires both labels:

- `automerge`
- `ai-agenteam-approved`

The automation refuses merge if checks fail, review requests changes, the PR comes from a fork, or the required labels are absent. GitHub branch rulesets remain the final enforcement layer.

## Autofix policy

The autofixer is a manually dispatched workflow. It runs the repository's deterministic fix scripts on a selected non-production branch and creates a PR. It never pushes to `main`, bypasses CI, or executes untrusted PR code with privileged credentials.

## Versioning

Use Conventional Commits. Release Please creates a release PR, changelog, semantic version tag, and GitHub Release. Container images are tagged with semantic version and full commit SHA. Deployments should pin the immutable image digest.
