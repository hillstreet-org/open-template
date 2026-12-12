# Operations Runbook

## Release health

For each release, record repository, version, commit SHA, workflow run, container image digest, Cloudflare deployment ID, Sentry release, and health-check result.

## Failed CI

1. Identify the failing job and exact commit.
2. Reproduce with the repository's documented command.
3. Add a regression test before changing behavior.
4. Apply deterministic autofix only on a non-production branch.
5. Open a PR using AUTOMATION_TOKEN and rerun all required checks.
6. Stop after three identical repair attempts and record the blocker.

## Failed AI review

1. Confirm AI_AGENTEAM_APP_ID and AI_AGENTEAM_CHECK_NAME are correct repository variables.
2. Confirm the AI AgenTeam app has access to the repository and completed review on the current PR head SHA.
3. Confirm the app check-run conclusion is success.
4. Confirm the app applied ai-agenteam-approved only after review.
5. Do not manually fabricate the approval label or bypass the required check.

## Failed staging

1. Stop production promotion.
2. Inspect Cloudflare deployment status and logs.
3. Verify environment variables, resource bindings, and database migrations.
4. Run the configured staging health endpoint and critical E2E tests.
5. Roll back to the last known-good deployment if service health is degraded.
6. Record the incident in Sentry and the project issue tracker.

## Failed production

1. Freeze further production promotion.
2. Identify the last known-good release and deployment ID.
3. Roll back to the last known-good immutable artifact or Cloudflare deployment.
4. Verify health, auth, database, and critical API paths.
5. Record the rollback commit, image digest, and Sentry incident.
6. Fix forward only through a new reviewed PR.

## Database and storage changes

Back up before destructive migrations. Prefer additive migrations, dual-read/dual-write transitions where appropriate, and reversible steps. Never automatically delete production data or storage objects.

## Operational limits

- Maximum identical repair attempts: 3.
- Maximum concurrent agent runs: 3.
- No paid fallback or plan upgrade.
- No production deployment when staging acceptance is missing or failing.
- No shared staging/production mutable storage.
- No automatic credential rotation or destructive permission changes.
