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
It publishes a new immutable GitHub Release tagged `vX.Y.Z` and a schema-v2
`remote-manifest.json`. It does not activate or roll back the release in the
central Registry.

Published versioned assets must never be overwritten. A second compatible
release is required before that release can be used as fallback.

Reusable workflow pin:

- PR verification: `HenrikGr/hgc-mfe-workflow/.github/workflows/verify.yml@7f5c1f60a8ff2fe505ee4f277d552f7f0b0db28f`
- Main publication: `HenrikGr/hgc-mfe-workflow/.github/workflows/publish.yml@7f5c1f60a8ff2fe505ee4f277d552f7f0b0db28f`

Private-repository reusable workflow verification is handled through the caller's PR workflow.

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
