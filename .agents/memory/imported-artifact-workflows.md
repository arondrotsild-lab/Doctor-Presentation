---
name: Imported artifact workflows
description: Runtime behavior to watch for when an imported pnpm workspace gains registered artifact services.
---

Artifact-managed workflows should be the only launch path for services already declared in `.replit-artifact/artifact.toml`. Imported legacy workflow entries in `.replit` can launch the same service a second time and cause `EADDRINUSE` on the artifact port.

**Why:** The imported project initially had both legacy `.replit` workflows and registered artifact workflows, so the same Vite presentation was started twice on port 25912.

**How to apply:** When an imported artifact preview reports a port collision, inspect `.replit` for duplicate launch entries before changing application code. Keep the required runtime modules and deployment settings, but remove only the legacy service workflow blocks.