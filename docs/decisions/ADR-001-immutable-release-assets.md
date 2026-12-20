# ADR-001: Publish immutable versioned Remote assets with a manifest

- **Status:** Superseded for production design
- **Date:** 2026-10-27

## Context
Host and Remote are independently built applications. Host needs a stable discovery URL, while each release must identify a coherent set of entry and chunk assets.

## Decision
The target implementation publishes the Remote entry, generated assets and
schema-v2 `remote-manifest.json` as GitHub Release assets. Version-specific
asset URLs remain required. Registry V2 and the per-release manifest replace
the stable `latest/download/remote-manifest.json` discovery mechanism.
Published versioned assets are architecturally treated as immutable: the workflow
must reject reused tags/releases and never overwrite or replace published assets.
Platform-enforced GitHub immutable Release behavior must not be assumed unless
repository configuration and GitHub API evidence establish it. Publication and active
Registry selection remain separate operations.

## Alternatives we considered and rejected

- **Let Host download files directly from a GitHub Actions run:** GitHub Actions can store build outputs as workflow artifacts. We chose instead to publish the files as assets of a GitHub Release. Host finds the published version through `remote-manifest.json`.
- **Overwrite the same file URLs for every release:** This could cause Host to load the entry file from one version and additional JavaScript files from another. We therefore use separate asset URLs for each version and do not overwrite published version assets.
- **Make Host build or locate Remote's source code:** This would make Host's build or configuration depend on the Remote repository and its build process. Instead, Remote publishes a release, and Host loads that published release at runtime.

## Consequences
Host can select versions without rebuilding, and entry/chunk assets remain tied to one release. GitHub availability and release workflow correctness become integration dependencies. Production hosting, caching, compatibility and supply-chain controls remain open.
