# New Repository Onboarding

## 1. Create the repository

1. Open the template repository and select **Use this template → Create a new repository**.
2. Select the correct organization and visibility.
3. Enable GitHub Actions in the new repository if copied workflows are initially disabled.
4. Update `README.md`, `project.config.json`, `package.json`, and the starter service.

## 2. Configure GitHub

1. Add a fine-grained `AUTOMATION_TOKEN` or GitHub App installation token with repository contents, pull requests, checks, and workflows permissions.
2. Add `GH_ADMIN_TOKEN` with repository Administration:write permission for one-time branch/security protection setup.
3. Install AI AgenTeam and set `AI_AGENTEAM_APP_ID` and `AI_AGENTEAM_CHECK_NAME` repository variables.
4. Run **Actions → Setup template repository**.
5. Confirm dependency alerts, Dependabot security updates, secret scanning, push protection, and `DEPENDENCY_GRAPH_ENABLED=true`.
6. Confirm `develop`, `staging`, and `main` exist and all three branches are protected.
7. Confirm labels exist and required checks are `validate`, `CodeQL`, and `ai-agenteam-approval`.

## 3. Configure provider integrations

Only configure integrations the project uses. See [Integrations](integrations.md) and [Secrets and permissions](secrets-and-permissions.md). Reuse existing provider resources; do not create duplicates.

## 4. Validate the pipeline

1. Create a small feature branch from `develop`.
2. Open a pull request into `develop`.
3. Confirm CI, CodeQL, and AI AgenTeam Approval Gate run on the same head SHA.
4. Confirm the app check is successful and the app applies `ai-agenteam-approved`.
5. Add `automerge` only when the PR is intentionally eligible for automatic merge.
6. Confirm squash merge and branch cleanup.
7. Confirm the develop-to-staging promotion PR is created and reviewed.
8. Configure staging deployment and smoke testing before production promotion.

## 5. Production safety

Production deployment and container publishing remain disabled until configured. Do not enable them until staging has passed application smoke tests, secrets are scoped, backups and rollback are tested, and provider quotas/costs are understood.
