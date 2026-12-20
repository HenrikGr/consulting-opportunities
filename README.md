# Consulting Opportunities — Module Federation Remote

Consulting Opportunities is the first real HGC-AB MFE Remote. It exposes
`./mount` through the framework-neutral Remote Mount Contract V1 and is
built independently for runtime loading by the HGC-AB Host.

## How to integrate with the Host

- **Remote key:** `consultingOpportunities`
- **Federation identity:** `consultingOpportunities`
- **Exposed module:** `./mount`
- **Contribution kind:** `remote-mount-v1`
- **Remote entry:** `consultingOpportunitiesEntry.js`

The values are declared in `mfe.remote.json`. Vite consumes that metadata for
federation identity, entry filename and expose declarations. Native
Module Federation `shared` configuration remains directly in `vite.config.js`.

## Technical modules

### Runtime dependencies

| Module | Purpose |
| --- | --- |
| `react` | Defines the feature UI as React components. |
| `react-dom` | Provides React's browser DOM rendering integration. |
| `@module-federation/vite` | Provides build-time federation integration. |

### Development and build dependencies

| Module | Purpose |
| --- | --- |
| `vite` | Runs the development server and builds the application. |
| `@vitejs/plugin-react` | Integrates React support into Vite. |
| `vite` | Runs the development server and builds the application. |
| `vitest` | Unit-level contract and lifecycle tests. |
| `playwright` | Browser verification where applicable. |

## How to publish a release

The reusable HGC MFE workflow validates metadata and builds this repository.
It publishes a new versioned GitHub Release tagged `vX.Y.Z` and a schema-v2
`remote-manifest.json`. The publication process rejects reused tags and asset
replacement. GitHub platform immutability is not assumed unless repository
configuration and GitHub API evidence establish it. It does not activate or
roll back the release in the central Registry.

Published versioned assets must never be overwritten. A second compatible
release is required before that release can be used as fallback.

Reusable workflow pin:

- PR verification: `HenrikGr/hgc-mfe-workflow/.github/workflows/verify.yml@98e367d10f6a80a3a5831d75ff8d1e1590ba5a31`
- Main publication: `HenrikGr/hgc-mfe-workflow/.github/workflows/publish.yml@2ccb03e42d7553a15156a86d5b243af8fff410db`

GitHub's native Release metadata is authoritative for the published version. The
workflow verifies the GitHub Release ID, tag, source commit, assets and sizes/digests
where available. `mfe.remote.json` is the Remote build contract used to generate
Manifest V2; it is not a custom GitHub Release Metadata schema. `remote-manifest.json`
is published as a GitHub Release asset and describes the Remote entry and exposes.
Automatic registration dispatch identifies the release and publication run to Registry;
Registry retrieves and verifies the Release independently before adding it to the
Release Catalog.

The three lifecycle domains are:

- GitHub Release: native published-release metadata and assets.
- Registry Release Catalog: accepted/registered releases, independent of runtime activation.
- Runtime `registry.json`: active/fallback releases and application/contribution configuration.

Registry registration is separate from activation and never writes state back to GitHub.

## How to run and develop locally

Install dependencies and start the development server:

```bash
npm ci
npm run dev
```

The Remote development server runs on port `5001`.

Build the Remote:

```bash
npm run build
```

Run the automated test suite:

```bash
npm test
```

This repository is public. Do not commit secrets or credentials.
