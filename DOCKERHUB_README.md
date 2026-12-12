# HillStreet service container

This repository publishes immutable container images for tagged releases when Docker Hub publishing is enabled.

## Image tags

- Semantic version: `1.2.3`
- Major/minor convenience tag: `1.2`
- Commit SHA: `sha-<full-commit-sha>`
- `latest`: latest release from the default branch

Deployments should pin an immutable digest rather than relying on `latest`.

## Health check

The example Node service exposes `GET /health` and returns HTTP 200 with a JSON status response.

See the repository README and release notes for the source, configuration, and security policy.
