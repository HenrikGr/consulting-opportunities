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

The Remote declares its exposed module and contribution kind; it does not
choose its runtime placement. Application registration and contribution
placement are controlled separately by HGC-MFE-Registry through the Runtime
Registry.

The Host provides the generic application route
`/apps/$applicationId`, which renders the `application.main` slot for the
selected application. A Remote contribution may also be assigned to the
Host-owned `landing.main` slot, which has a global capacity of one
`remote-mount-v1` contribution. Whether Consulting Opportunities is assigned
to `landing.main` is a separate Registry configuration decision; it does not
change the application's generic route.

Runtime placement is not release metadata. Changing a contribution's placement
does not require a new Remote build or release.

## Technical modules

### Runtime dependencies

| Module | Purpose |
| --- | --- |
| `react` | Defines the feature UI as React components. |
| `react-dom` | Provides React's browser DOM rendering integration. |

### Development and build dependencies

| Module | Purpose |
| --- | --- |
| `@module-federation/vite` | Provides build-time federation integration. |
| `vite` | Runs the development server and builds the application. |
| `@vitejs/plugin-react` | Integrates React support into Vite. |
| `vitest` | Unit-level contract and lifecycle tests. |
| `playwright` | Browser verification where applicable. |

## How to publish a release

The reusable HGC MFE workflow validates metadata and builds this repository.
It publishes a new immutable GitHub Release tagged `vX.Y.Z` and a schema-v2
`remote-manifest.json`. After successful publication and release verification,
the workflow automatically dispatches Registry registration.

Registration creates a catalog-only pull request in
`HenrikGr/hgc-mfe-registry` for the verified Release. It does not activate the
Release in the Runtime Registry or select it as active or fallback. Activation
and rollback are separate, controlled Runtime Registry operations.

Published versioned assets must never be overwritten. A second compatible
release is required before that release can be used as fallback.

Reusable workflow pin:

- PR verification: `HenrikGr/hgc-mfe-workflow/.github/workflows/verify.yml@98e367d10f6a80a3a5831d75ff8d1e1590ba5a31`
- Main publication: `HenrikGr/hgc-mfe-workflow/.github/workflows/publish.yml@2ccb03e42d7553a15156a86d5b243af8fff410db`

The publication workflow uses `HGC_GITHUB_TOKEN` for two purposes:

- `workflow-repository-token` reads the private reusable workflow
  implementation.
- `registry-dispatch-token` dispatches the Registry registration workflow
  after the published Release has been verified.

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
