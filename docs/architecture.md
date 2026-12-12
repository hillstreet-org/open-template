# Engineering Architecture

## Source of truth

GitHub is the source of truth for source code, pull requests, checks, releases, and deployment evidence. Linear is the delivery planning system. Sentry is the production error and release system. Notion is internal operating knowledge. GitBook is published technical documentation.

## Separation of concerns

- GitHub: source control, CI, code review, release automation.
- Cloudflare: edge runtime, Workers, Pages, Durable Objects, D1, R2, KV, Workers AI, and Agents SDK where selected.
- Docker Hub: public OCI image distribution.
- Linear: project planning, issue ownership, and delivery status.
- Sentry: errors, performance, release health, and deployment markers.
- Notion: internal runbooks, decisions, architecture records, and operating procedures.
- GitBook: version-controlled external documentation.
- AI AgenTeam: independent pull-request review and approval signal.

Do not create duplicate gateways, duplicate databases, or duplicate integration connections when a canonical resource already exists.

## Runtime and data

Prefer Cloudflare Workers for edge APIs and Agents; use Durable Objects for strongly coordinated per-agent state; use D1 for relational control-plane data; use R2 for object storage; use KV for cache/configuration with explicit environment isolation. Select each service only when its consistency and access patterns fit.

## Environment isolation

Staging and production must not share mutable databases, KV namespaces, secrets, or storage buckets. Keep separate resource IDs and environment-scoped credentials. Promotion must not copy production data into staging unless approved and sanitized.
