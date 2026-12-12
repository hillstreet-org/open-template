# Free-Tier-First Policy

The template itself does not require a paid service. Optional provider features are subject to current plan limits, account region, and terms.

## Hard policy

- Target additional monthly spend: $0.00.
- No paid fallback, automatic plan upgrade, purchase, or usage expansion.
- Prefer existing free resources and open-source tooling; do not create duplicate services.
- Set concurrency, retry, and retention limits.
- Keep Cloudflare deployment and Docker Hub publishing disabled until the owner configures them.
- R2 object storage is optional and disabled by default; do not provision buckets or enable R2 bindings until the account's free allocation and request limits are confirmed.
- Use public repositories only when source and data classification permit.
- Treat private repository Actions minutes, storage, and artifact quotas as limited.
- Review provider pricing and quota limits before enabling a new feature.

The repository does not promise unlimited builds, inference, storage, or monitoring. If a provider's free quota is exhausted, the workflow must stop or queue rather than silently switch to a paid service.
