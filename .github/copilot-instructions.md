# Consulting Opportunities Remote Repository Instructions

These instructions apply to AI-assisted work in the Consulting Opportunities repository. They complement the shared HGC-ASE engineering principles and Runtime Composition architecture.

## 1. Repository responsibility

Consulting Opportunities is an independently owned MFE Remote and the first planned HGC-AB business capability.

This repository owns:
- Consulting Opportunities Remote UI and business-domain behaviour.
- Remote frontend source, tests and build configuration.
- Remote metadata and Module Federation configuration.
- The Remote Mount Contract V1 implementation exposed as `./mount`.
- Caller workflows that consume the reusable HGC-MFE-Workflow workflows.
- Versioned Remote release publication initiated through the reusable workflow.

It does not own Host routes, slot definitions, Registry application registration, active/fallback release selection or reusable workflow implementation.

## 2. Required authoritative sources

Before architecture-dependent analysis or changes, read the current versions of:

1. HGC-ASE `docs/working-model/architecture/Runtime-Composition-Architecture-Reference.md`.
2. HGC-ASE `docs/working-model/platform/MFE-Platform-Engineering-Contracts.md`.
3. This repository's `README.md`, `mfe.remote.json`, Module Federation configuration, mount implementation, tests and caller workflows.
4. HGC-AB `docs/implementation/Runtime-Composition-Implementation-Plan.md` for current cross-repository workstreams and acceptance criteria.

Use current reusable workflow interfaces from HGC-MFE-Workflow. Do not rely on removed ADRs, old implementation prompts or historical PoC documents.

## 3. Remote contract invariants

- Preserve the stable Remote key and federation identity unless an approved decision changes them.
- Keep `mfe.remote.json`, Module Federation configuration, generated entry filename and exposed module consistent.
- Expose the framework-neutral Remote Mount Contract V1 through `./mount`.
- The mount implementation must return a lifecycle-safe, idempotent unmount handle and clean up resources it owns.
- Do not pass framework-specific objects across the Host/Remote boundary.
- The Remote owns its UI and business behaviour; the Host owns the composition container, routing, slot placement and lifecycle orchestration.
- Do not embed Registry application placement or active/fallback release selection in Remote metadata.
- Do not add Host-specific runtime responsibilities to the Remote.

## 4. Release and workflow invariants

- Use the shared HGC-MFE-Workflow reusable workflows and their current documented caller contract.
- Pin reusable workflow references immutably and keep the `workflow-ref` input consistent with the called revision.
- Keep verification read-only and publication restricted to the approved caller release branch/event.
- Publish versioned immutable assets and Manifest V2 through the reusable workflow.
- Publication triggers Registry catalog registration only; it does not activate the release or select application placement.
- Do not reuse, overwrite or delete published release tags/assets.

## 5. Engineering and verification

- `develop` is the development and integration baseline; `main` is the stable promotion baseline.
- Inspect current branch, metadata, source, configuration, workflows and tests before editing.
- Verify mount, unmount, repeated mount/unmount, cleanup, failure handling and Host integration as appropriate.
- Verify production build output, entry and dependent asset paths, manifest consistency and release workflow behaviour.
- Distinguish Remote-local tests from actual Host/Registry end-to-end evidence.
- Report exact commands, versions, commit SHAs, workflow run links, results and exclusions.

Do not publish a release, dispatch or modify live Registry state, commit, push, merge, delete branches or change repository settings unless Henrik explicitly authorises the action.

## 6. Decision and communication rules

Keep Remote product responsibilities separate from Host platform and Registry responsibilities. Identify contract conflicts rather than silently working around them. Henrik owns scope, material decisions and acceptance.
