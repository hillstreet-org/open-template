# Cloudflare Workers and AI Agents

## Recommended runtime

Cloudflare Agents are stateful Durable Object-based agents. The Agents SDK adds lifecycle, state, WebSockets, scheduling, and related capabilities. Workers AI can provide inference through an AI binding. Use Cloudflare Workflows for durable multi-step tasks that need retries, checkpoints, and wait states.

Official documentation:
- Agents getting started: https://developers.cloudflare.com/agents/getting-started/
- Agents quick start: https://developers.cloudflare.com/agents/getting-started/quick-start/
- Add Agents to an existing project: https://developers.cloudflare.com/agents/getting-started/add-to-existing-project/
- Workers AI: https://developers.cloudflare.com/workers-ai/
- Workflows: https://developers.cloudflare.com/workflows/

## Add the SDK

    npm install agents

For a complete React/Vite agent starter, use the official starter:

    npm create cloudflare@latest -- --template cloudflare/agents-starter

For an existing Worker, add an Agent class, register its Durable Object binding, and add a SQLite-backed Durable Object migration. The reference files wrangler.jsonc.example and src/agent.example.ts show the starting shape. Copy and adapt them; do not deploy the example name or bindings unchanged.

## Production requirements

- Separate staging and production Durable Object bindings, migrations, D1 databases, R2 buckets, and KV namespaces.
- Keep provider credentials in Worker secrets, not Wrangler vars or committed JSON.
- Authenticate every agent endpoint and scope each tool to a user/project.
- Use explicit tool allowlists and default-deny mutation permissions.
- Bound model calls, task duration, retries, concurrency, and storage growth.
- Record correlation IDs and redact secrets from logs.
- Test migration and rollback behavior before production.
- Do not treat an AI-generated response as proof that an external side effect succeeded; verify the system of record.

## Free-tier operation

Use Cloudflare's current free-plan limits as hard quotas. Set rate limits and budget alerts where available. Keep the default template deployment disabled until the owner has confirmed account limits and resource bindings. No paid upgrade or usage purchase is automated.
