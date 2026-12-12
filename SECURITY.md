# Security Policy

## Reporting

Report suspected vulnerabilities privately to the repository maintainers through GitHub's private vulnerability reporting feature. Do not publish exploit details in public issues.

## Baseline

- Never commit credentials, tokens, private keys, certificates, production data, or personal data.
- Use GitHub Actions secrets and environment-scoped permissions.
- Give each integration a dedicated, least-privilege identity.
- Do not expose write credentials to fork pull requests or untrusted build steps.
- Require pull requests and CI before merging protected branches.
- Keep dependencies and GitHub Actions updated through Dependabot.
- Review Cloudflare, Docker Hub, Sentry, Linear, Notion, GitBook, and GitHub App permissions periodically.
- Revoke exposed credentials immediately and inspect audit logs.
- Keep backups and a tested rollback procedure before production migrations.

## Automation safety

The autofixer is restricted to manual dispatch and non-production branches. Auto-merge requires passing CI, the §automerge§ label, the §ai-agenteam-approved§ label, and no outstanding change-request review. Production promotion requires a successful staging acceptance run.

Never use §pull_request_target§ to execute untrusted pull-request code with privileged credentials.
