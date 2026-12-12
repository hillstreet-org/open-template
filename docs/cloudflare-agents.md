# Cloudflare Workers, Storage, and AI Agents

## Intended resource layout

| Resource | Purpose | Environment policy |
|---|---|---|
| Workers | API and edge runtime | Separate staging and production Worker names |
| Durable Objects | Stateful agent instances and coordination | Isolated by Worker environment |
| D1 | Relational application/control-plane data | Separate staging and production databases |
| KV | Cache and low-risk configuration | Separate namespaces; not a relational database |
| Workers AI | Inference binding for selected agent features | Bound by current free quota; no paid fallback |
| R2 | Object storage | Optional; not provisioned or bound by default to avoid unexpected charges |

## Bootstrap

1. Use the existing Cloudflare account and canonical zone.
2. Create separate staging and production D1 databases.
3. Create separate KV namespaces for staging and production.
4. Only create R2 buckets if the free allocation and usage limits are confirmed.
5. Copy `wrangler.jsonc.example` to `wrangler.jsonc`.
6. Replace every Worker name, D1 ID, KV ID, domain, and zone placeholder with verified resource identifiers.
7. Add domain routes only after confirming zone and DNS ownership.
8. Configure `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as GitHub Actions environment secrets.
9. Set `deployment.enabled=true` and `deployment.provider=cloudflare-workers` only after staging smoke tests are ready.

## Agents SDK

Cloudflare Agents are stateful Durable Object-based agents. The SDK provides lifecycle, state, WebSockets, scheduling, and related functionality. Workers AI is exposed through an AI binding.

Official documentation:
- https://developers.cloudflare.com/agents/getting-started/
- https://developers.cloudflare.com/agents/getting-started/quick-start/
- https://developers.cloudflare.com/agents/getting-started/add-to-existing-project/
- https://developers.cloudflare.com/workers-ai/
- https://developers.cloudflare.com/workflows/
- https://developers.cloudflare.com/d1/
- https://developers.cloudflare.com/kv/
- https://developers.cloudflare.com/r2/

Install the SDK and Wrangler in a Worker project:

```sh
npm install agents
npm install --save-dev wrangler
```

The `src/agent.example.ts` file demonstrates a Durable Object agent with a bounded counter, health endpoint, Workers AI binding, D1 binding, and KV binding. It is a starting example, not a production business schema.

## Database and storage rules

- Apply additive D1 migrations; back up before destructive changes.
- Never share mutable D1, KV, or R2 resources between staging and production.
- Use D1 for relational data, KV for cache/configuration, Durable Objects for coordinated state, and R2 only for object payloads.
- Do not store credentials in D1/KV or expose them through agent tools.
- Add R2 only after explicit free-tier/quota verification; do not assume unlimited free storage.
- Set retention, lifecycle, and access policies before storing user uploads.

## Domain and deployment

Use separate hostnames for staging and production, for example `staging.api.example.com` and `api.example.com`. These are placeholders; replace them with domains already owned and configured in Cloudflare. Keep DNS and Worker route changes scoped to the selected project. Never change existing production DNS as part of template bootstrap.

The GitHub deployment workflow is disabled by default. It deploys only from `staging` or `main`, uses separate GitHub Actions environments, and requires a scoped Cloudflare API token. A successful deployment is not production-ready until staging health checks and application-level smoke tests pass.

## Cost and security

- No resource is created by this repository's workflows.
- No paid upgrade, paid fallback, or automatic usage expansion is permitted.
- Enforce quotas and rate limits for AI calls and agent tools.
- Authenticate every agent route and authorize every tool against the current user/project.
- Use default-deny mutation permissions, bounded retries, and idempotency keys.
- Redact secrets from logs and keep production credentials out of pull-request jobs.
