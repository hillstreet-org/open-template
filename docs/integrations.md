# Integrations

## GitHub and AI AgenTeam

Install the AI AgenTeam GitHub App on the hillstreet-org organization and grant access only to the repositories that need review. Confirm the app can read pull requests, create review/check results, and apply the ai-agenteam-approved label only after a completed review. Verify the exact check-run name before adding it as a required check. Do not copy a GitHub App client secret or private key into prompts or repository files.

## Linear

Connect the GitHub integration from the intended general-purpose Linear workspace. Link PRs and commits to issue IDs in branch names, titles, and commit messages. Use one canonical Linear issue per work unit; do not mirror every comment or status into duplicate systems. Do not connect this generic template to a workspace dedicated to a restricted or unrelated business.

## Sentry

Create one Sentry project per deployed service/environment as appropriate. Configure SENTRY_AUTH_TOKEN, SENTRY_ORG, and SENTRY_PROJECT as GitHub Actions secrets. The release workflow creates and finalizes a release and records a production deployment. Use environment-specific DSNs and do not expose auth tokens to client bundles.

## Notion

Use Notion as the internal knowledge base for architecture decisions, operating procedures, incident records, and onboarding. Prefer a single project home page linked to the GitHub repository and Linear project. Keep private evidence, personal data, and client records outside public repository documentation. If API synchronization is added, use a scoped integration token and explicit page/database IDs; do not invent a schema or write to an unselected workspace.

## GitBook

Use the repository's docs/ folder as the source for published technical documentation. Prefer GitBook Git Sync configured to open a pull request rather than pushing directly to a protected branch. If direct export is unavoidable, use a dedicated gitbook-sync branch and review a PR into main; never weaken main-branch protection to accommodate a documentation bot.

## Docker Hub

Configure DOCKERHUB_USERNAME, DOCKERHUB_TOKEN, and DOCKERHUB_REPOSITORY as GitHub Actions secrets. Use a dedicated least-privilege access token. The release workflow publishes only when containers.enabled is true and a Dockerfile exists. The overview is synchronized from DOCKERHUB_README.md.

## Cloudflare

Configure CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID as environment secrets. Use separate staging and production environments and tokens scoped to the required resources. The deployment workflow remains disabled while deployment.enabled is false. For the Agents SDK reference, install agents and wrangler, copy the example Wrangler configuration, generate types, and run tests before enabling deployment.

## Dependency review

The dependency-review job is conditional because GitHub requires the repository dependency graph to be enabled. Enable **Settings → Code security and analysis → Dependency graph**, then add the repository variable DEPENDENCY_GRAPH_ENABLED=true. Until then, CI still runs npm audit and CodeQL; the dependency-review job is skipped rather than failed.

## Connection and cost policy

Use one canonical connection per provider. Do not configure the same service through multiple connectors without a documented reason. No integration may auto-upgrade a plan, purchase usage, or silently fall back to a paid service.
