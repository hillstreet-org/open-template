# Secrets and Permissions

## Required GitHub Actions secrets

| Secret | Purpose | Minimum scope |
|---|---|---|
| `AUTOMATION_TOKEN` | Create promotion/release PRs and enable auto-merge | Contents, pull requests, checks, workflows write/read as required |
| `GH_ADMIN_TOKEN` | One-time branch/security protection setup | Repository Administration: write |
| `CLOUDFLARE_API_TOKEN` | Wrangler deployment | Only selected Workers/D1/KV permissions |
| `CLOUDFLARE_ACCOUNT_ID` | Select the Cloudflare account | Staging and production environments |

## Optional provider secrets

| Secret | Purpose |
|---|---|
| `DOCKERHUB_USERNAME` | Docker Hub namespace |
| `DOCKERHUB_TOKEN` | Least-privilege Docker Hub push/overview token |
| `DOCKERHUB_REPOSITORY` | Image repository name |
| `SENTRY_AUTH_TOKEN` | Sentry release/deploy creation |
| `SENTRY_ORG` | Sentry organization slug |
| `SENTRY_PROJECT` | Sentry project slug |
| `STAGING_SMOKE_TEST_URL` | Staging application health endpoint |

Set Cloudflare and staging smoke-test values as environment-scoped secrets, with separate staging and production environments. Do not add secrets for unused integrations.

## Repository Actions variables

| Variable | Purpose |
|---|---|
| `AI_AGENTEAM_APP_ID` | Numeric ID of the installed AI AgenTeam GitHub App |
| `AI_AGENTEAM_CHECK_NAME` | Exact check-run name emitted by AI AgenTeam |
| `DEPENDENCY_GRAPH_ENABLED` | Set to `true` after dependency graph is enabled |

The setup workflow creates `DEPENDENCY_GRAPH_ENABLED=true` and enables dependency alerts/security updates. The AI AgenTeam Approval Gate fails closed if either AI variable is missing or if the app check is not successful for the exact PR head SHA.

## GitHub Actions permissions

Each workflow declares minimum `GITHUB_TOKEN` permissions. Do not grant `write-all`. Do not use `pull_request_target` to check out or execute untrusted pull-request code.

## GitHub App credentials

Prefer a GitHub App installation token over a long-lived personal access token. Grant repository access only to the repositories that need automation. Rotate exposed credentials and inspect audit activity. Never place app private keys, client secrets, or tokens in source files, prompts, issues, pull requests, or logs.

## Cloudflare tokens

Use separate staging and production API tokens with only the permissions needed for the specific Worker and bindings. Never use the Global API Key. Rotate exposed tokens and inspect Cloudflare audit logs.

## Secret exposure response

1. Revoke/rotate the exposed credential at its provider.
2. Inspect provider audit and usage logs.
3. Remove the value from current files, history, artifacts, and logs where possible.
4. Update the secret store.
5. Re-run authentication and deployment checks.
6. Record the incident without copying the secret into the incident record.
