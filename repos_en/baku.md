# baku — Headless Blender scene editing for agents

**Repo:** https://github.com/anomalyco/baku · **Language:** Rust · **License:** GPL-3.0-or-later

## What does it do?
Baku keeps a Blender process running for each document. An agent can edit the scene in Psychoscript through the CLI or MCP and inspect a preview frame.

## Use cases
- Compare camera angles for product shots.
- Test a material under different lights.
- Render a sequence from one scene.

## Pros
- Successive edits reuse the running Blender process.
- Snapshots make it easy to restore a previous scene state.
- GPU workers can reuse loaded shaders.

## Cons
- Existing Python scripts cannot run directly.
- Live simulation caches cannot move to an isolated GPU worker.
- Unsaved edits in parked sessions can be discarded after the default 24-hour expiry.

## Repo health
- **Data as of 2026-12-28:** Stars: **1,703** · Forks: **91** · Open issues/PRs: **45** · Last commit: [2026-12-28](https://github.com/anomalyco/baku/commit/b47416b2015f4be54db95f5518f5403a0974dfb9) · Latest release: [v0.7.5](https://github.com/anomalyco/baku/releases/tag/v0.7.5) (2026-12-18) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/anomalyco/baku)
- Assessment (2026-12-28): Active development. Recent fixes postdate the packaged release.

## Best practices
- **Scenario:** Simulation → **How to use:** Bake supported simulations to portable data before GPU rendering or use Cycles CPU.
- **Scenario:** Long sessions → **How to use:** Save the scene to a separate file before parking it.

## Alternatives
- **Blender CLI** — for existing Python automation.
- **Blender UI** — for hands-on modeling.

## Verdict summary
- ✅ **Use:** If an agent will make many incremental edits to one scene.
- ❌ **Skip:** If your workflow depends on running Python add-ons directly.
