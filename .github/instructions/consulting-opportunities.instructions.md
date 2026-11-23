---
applyTo: "**"
---

# Consulting Opportunities Remote

This repository owns the Consulting Opportunities application functionality.

It is located at the workspace root under `consulting-opportunities/` and is maintained independently of other repositories.

The Remote is responsible only for:
- Its own user interface.
- Its domain-specific logic and validation.
- Its feature-specific errors.

The Remote must not implement or duplicate platform capabilities (routing, authentication, shared HTTP). The Host–Remote integration is currently limited to the exposed Module Federation module and the Remote release manifest. A more detailed contract has not been decided.

Respect the established integration contracts between the Remote and Host.
