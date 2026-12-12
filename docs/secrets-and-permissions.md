# Secrets and Permissions

## GitHub repository/environment secrets

| Secret | Purpose | Scope |
|---|---|---|
| CLOUDFLARE_API_TOKEN | Wrangler deployment | Staging and production environments, separate tokens recommended |
| CLOUDFLARE_ACCOUNT_ID | Cloudflare account selection | Staging and production environments |
| DOCKERHUB_USERNAME | Docker Hub namespace | Release workflow |
| DOCKERHUB_TOKEN | Docker Hub push and overview token | Release workflow; least privilege |
| DOCKERHUB_REPOSITORY | Docker Hub repository name | Release workflow |
| SENTRY_AUTH_TOKEN | Sentry release/deploy creation | Release workflow |
| SENTRY_ORG | Sentry organization slug | Release workflow |
| SENTRY_PROJECT | Sentry project slug | Release workflow |
| RELEASE_TOKEN | Optional GitHub App/PAT token for release events that must trigger downstream workflows | Release workflow |
| GH_ADMIN_TOKEN | Optional admin-scoped token for repository rulesets and labels | Manual admin workflows only |

Do not create secrets for integrations the project does not use. Do not place credentials in project.config.json, .env.example, README, issues, PRs, or logs.

## GitHub Actions permissions

Workflows declare the minimum GITHUB_TOKEN permissions they need. Do not grant write-all. Do not use pull_request_target to check out or execute untrusted PR code.

## GitHub App credentials

Use a dedicated GitHub App installation token for cross-repository automation where needed. Store its private key in GitHub Actions secrets or an approved secret manager. Rotate any credential exposed in chat or logs and inspect audit activity. The App Client ID is an identifier; the client secret is not a private key.

## Cloudflare tokens

Use separate staging and production API tokens with only the permissions needed for the specific Worker/Pages resources. Never use the Global API Key. Rotate exposed tokens and inspect Cloudflare audit logs.

## Secret exposure response

1. Revoke/rotate the exposed credential at its provider.
2. Inspect provider audit and usage logs.
3. Remove the value from current files, history, artifacts, and logs where possible.
4. Update the secret store.
5. Re-run authentication and deployment checks.
6. Record the incident without copying the secret into the incident record.
