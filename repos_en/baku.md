# baku — Headless Blender scene editing for agents

**Repo:** https://github.com/anomalyco/baku · **Language:** Rust · **License:** GPL-3.0-or-later

## What does it do?
Baku lets an AI agent edit a Blender scene without opening a window. The agent uses Psychoscript, Baku's restricted scripting language, instead of Python; Blender stays open in the background, so small changes do not restart it. It connects through a command line or MCP. It can return to a scene snapshot and produce frames or contact sheets.

## Use cases
- Try different camera angles in a product scene.
- Have an agent correct a model step by step.
- Compare the same scene with other materials and lights.
- Render frames of a short animation in the background.
- Work on several Blender files in separate sessions.

## Pros
- **Fast repeats:** the scene and graphics worker stay loaded, so nothing reloads at every step.
- **Limited power:** the agent uses a defined language and does not run arbitrary Python.
- **You can go back:** return to a snapshot after a bad change.
- **Editing and rendering are separate:** the scene and undo history survive if the renderer crashes.
- **Linux, Windows x64 and Apple silicon Macs** are supported.

## Cons
- **Python scripts do not run directly:** existing add-ons and automation must be adapted to Psychoscript.
- **Limited live simulation:** unbaked cloth, particles and rigid bodies are refused in the separate graphics process.
- **Open bugs in GLTF export:** bone direction and multi-target face animation can break ([#713](https://github.com/anomalyco/baku/issues/713), #712).
- **The cloud spending cap can be exceeded:** during staged scaling it is reported to apply per worker ([#704](https://github.com/anomalyco/baku/issues/704)).
- **Saving is up to you:** a short-lived session can close and unsaved work can be lost.
- **The GPL license** brings source terms when you distribute a modified version.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,774** · Forks: **98** · Open issues/PRs: **51** · Last commit: [2026-12-30](https://github.com/anomalyco/baku/commit/905ff240b53d1264b9b0f93795aa8b93d795ab20) · Latest release: [v0.7.5](https://github.com/anomalyco/baku/releases/tag/v0.7.5) (2026-12-18) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/anomalyco/baku)
- Assessment (2026-12-30): **very active** — opened on December 8, 2026, with 0.7.5 released and quick fixes. The documentation and reports were reviewed; no scene was produced.

## Best practices
- **Scenario:** First try → **How to use:** Open a copy of the file in a named session, check it with `session.ping` and change one object.
- **Scenario:** Simulation → **How to use:** Bake supported data to a file first; otherwise use Cycles CPU.
- **Scenario:** Game model → **How to use:** Open the GLB in the engine and do not deliver before checking the skeleton and face animation by eye.
- **Scenario:** Cloud → **How to use:** Start with one worker and also set a spending limit in the provider's dashboard.

## Alternatives
- **bob** — If you want simple models and images from an agent without installing Blender.
- **Blender Python API** — If you will keep existing add-ons and full control.
- **The Blender interface** — If you will shape the model by hand.

## Verdict summary
- ✅ **Use:** If you want an agent to make many small, reversible changes in the same Blender scene.
- ❌ **Skip:** If you depend on Python add-ons, deliver rigged GLTF files, or will build the scene by hand.
