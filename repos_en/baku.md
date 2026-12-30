# baku — Headless Blender scene editing for agents

**Repo:** https://github.com/anomalyco/baku · **Language:** Rust · **License:** GPL-3.0-or-later

## What does it do?
Baku lets an AI agent edit a Blender scene without opening a window. The agent uses Psychoscript, Baku's restricted scripting language, instead of Python; Blender stays open in the background, so small changes do not restart it. It connects through a command line or MCP. It can return to a scene snapshot and produce frames or contact sheets.

Baku separates the process that edits a scene from the graphics process that creates images. If graphics work fails, the open scene and undo history may survive. Several files can be edited on one computer while image work waits for a graphics card. `job.wait` and `job.cancel` manage long image jobs separately.

Psychoscript is not a new Python that runs every Blender add-on. It is a limited language for objects, materials, light and animation. The limit improves safety but means an existing script may not work unchanged.

## Use cases
- Try different camera angles in a product scene.
- Have an agent correct a model step by step.
- Compare the same scene with other materials and lights.
- Render frames of a short animation in the background.
- Work on several Blender files in separate sessions.
- See four camera views on one contact sheet.
- Watch scene changes on another computer without editing.
- Continue editing another Blender file while graphics hardware is busy.

## Pros
- **Fast repeats:** the scene and graphics worker stay loaded, so nothing reloads at every step.
- **Limited power:** the agent uses a defined language and does not run arbitrary Python.
- **You can go back:** return to a snapshot after a bad change.
- **Editing and rendering are separate:** the scene and undo history survive if the renderer crashes.
- **Linux, Windows x64 and Apple silicon Macs** are supported.
- **Returning keeps session identity:** using one request key within 24 hours stops an interrupted agent from creating another blank scene by mistake.
- **Limits can be inspected:** the tool lists allowed commands and scene schema, so an agent need not guess Python calls.
- **You can make a contact sheet:** compare light, camera and spacing in one image rather than opening separate frames.
- **A CPU option remains:** Cycles can produce images more slowly without a suitable graphics card.
- **Image work has a queue:** the default starts with two graphics jobs and closes an unused warm process when needed. Shared projects see a clearer wait than a random memory error.

## Cons
- **Python scripts do not run directly:** existing add-ons and automation must be adapted to Psychoscript.
- **Limited live simulation:** unbaked cloth, particles and rigid bodies are refused in the separate graphics process.
- **Open bugs in GLTF export:** bone direction and multi-target face animation can break ([#713](https://github.com/anomalyco/baku/issues/713), #712).
- **The cloud spending cap can be exceeded:** during staged scaling it is reported to apply per worker ([#704](https://github.com/anomalyco/baku/issues/704)).
- **Saving is up to you:** a short-lived session can close and unsaved work can be lost.
- **The GPL license** brings source terms when you distribute a modified version.
- **Temporary work is easy to lose:** an unnamed session may close after ten unused minutes. An agent must save `.blend` before saying the job is done.
- **GLTF faults may look silent:** a good-looking scene does not prove bones or face movement work in a game. Test the target engine.
- **Cloud growth has a money risk:** a per-worker limit may be higher in total than expected, so do not rely on Baku alone.
- **There is another app to learn:** Baku is not one small button for Blender. Without knowing sessions, snapshots, jobs and image commands, you may lose track of file state.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,774** · Forks: **98** · Open issues/PRs: **51** · Last commit: [2026-12-30](https://github.com/anomalyco/baku/commit/905ff240b53d1264b9b0f93795aa8b93d795ab20) · Latest release: [v0.7.5](https://github.com/anomalyco/baku/releases/tag/v0.7.5) (2026-12-18) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/anomalyco/baku)
- Assessment (2026-12-30): **very active** — opened on December 8, 2026, with 0.7.5 released and quick fixes. The documentation and reports were reviewed; no scene was produced.

## Best practices
- **Scenario:** First try → **How to use:** Open a copy of the file in a named session, check it with `session.ping` and change one object.
- **Scenario:** Simulation → **How to use:** Bake supported data to a file first; otherwise use Cycles CPU.
- **Scenario:** Game model → **How to use:** Open the GLB in the engine and do not deliver before checking the skeleton and face animation by eye.
- **Scenario:** Cloud → **How to use:** Start with one worker and also set a spending limit in the provider's dashboard.
- **Scenario:** File safety → **How to use:** Give the agent a copy. Save a named snapshot after every three changes and open the scene on your computer.
- **Scenario:** Camera study → **How to use:** Render one frame with 25 samples first. After approving its angle, move to high quality rather than waiting for a full film.
- **Scenario:** Traceable work → **How to use:** Do not say "make it pretty". Ask for one material, light and measurement, then compare `inspect` with the prior snapshot.
- **Scenario:** GLB delivery → **How to use:** Prepare idle, turning, walking and face movements. Do not accept a model until all four work in the target engine.
- **Scenario:** Second agent → **How to use:** Do not give two agents the same session name. Use a scene for each task, save at the end and let one agent combine them.

## Alternatives
- **bob** — If you want simple models and images from an agent without installing Blender.
- **Blender Python API** — If you will keep existing add-ons and full control.
- **The Blender interface** — If you will shape the model by hand.
- **sculta** — If you want a small 3D engine for agents without a Blender file.
- **BlenderKit** — If finding ready models and materials is your main need.

## Verdict summary
- ✅ **Use:** If you want an agent to make many small, reversible changes in the same Blender scene.
- ❌ **Skip:** If you depend on Python add-ons, deliver rigged GLTF files, or will build the scene by hand.
