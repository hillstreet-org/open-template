# Contributing

## Workflow

1. Create a focused branch from `develop`: `feature/<short-name>` or `fix/<short-name>`.
2. Keep one task and one logical change per pull request.
3. Add or update tests for behavior changes.
4. Run `npm ci`, `npm run validate`, and `npm test`.
5. Use Conventional Commits, for example `feat(api): add health endpoint` or `fix(auth): reject expired sessions`.
6. Open a pull request into `develop`. Never push directly to `main`.
7. Resolve all review threads and wait for required checks.

## Quality gates

- No committed secrets, private keys, personal data, or production exports.
- No unreviewed database or storage deletion.
- No unbounded retries or unbounded autonomous mutation.
- No production deployment from a feature branch.
- Tests must verify outcomes, not implementation details.
- Pin container releases to immutable digests in deployed environments.

## Autofix

The autofix workflow is manual-dispatch only. It runs project-provided deterministic scripts such as `format:fix`, `lint:fix`, and `autofix` on a selected non-production branch, then opens a pull request. AI-generated changes must still pass CI and AI AgenTeam review.

## Release conventions

Use Conventional Commits. Release Please calculates the next version, updates the changelog, and opens a release pull request. Production is promoted from a tested staging branch.
