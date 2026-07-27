---
name: Imported artifact registration
description: Behavior of imported artifacts that have files and managed workflows but no registry entry.
---

Imported artifacts can be fully runnable through their existing managed workflow while still being absent from the artifact registry and unavailable to the artifact presentation pane. In that case, preserve the imported artifact and verify it through the managed workflow and shared proxy instead of creating a duplicate artifact.

**Why:** The imported slide deck served successfully after dependencies were installed, but `listArtifacts()` returned no entries and `presentArtifact()` could not resolve the existing artifact ID.

**How to apply:** Use the existing workflow from the imported `.replit-artifact/artifact.toml`, validate/typecheck the package, and use proxy requests plus workflow/browser logs for runtime verification when screenshot presentation cannot resolve the artifact.