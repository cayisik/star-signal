# ashen-engine — a Python/OpenGL cinematic procedural scene renderer for making 3D films with a local agent on a Windows PC

**Repo:** https://github.com/nkieswetter/ashen-engine · **Language:** Python · **License:** Apache-2.0 (original software + guides) + CC BY 4.0 (named pictures/textures)

## What does it do?
Ashen Engine is a core built for making 3D films step by step from the question "what should the audience see?" rather than writing code by hand: `ashen_core` is a pip-installable Python package that renders offscreen with OpenGL 3.3. Its scene API (box, cylinder, lathe, ring, triangle mesh, material, sun/shadows, sky, reflective ground, camera) and `render` / `sequence` commands produce PNG frames and WebM films. The repo also ships guides written to be read by a local coding agent; the agent checks the hardware, asks permission, sets up, makes one "take", and produces new versions under the user's direction. There are two built-in films: a 5-second copper ring sunset with the core alone, and an 8-second flight through a stone arch into a burning city with the separate Bridge kit.

## Use cases
- Directing short cinematic 3D clips by telling a coding agent what to show (conversational directing; the films are silent)
- Changing controls like lighting, camera, colour, hour and reflections on the sample world to produce variations (takes)
- Building your own procedural scenes directly in Python with the API (`Scene`, `Camera`, `Renderer`, `Material`)
- Studying or extending a small 3D rendering engine (shadow map, material approximation, ordered draw passes) as a compact implementation
- Using it as example documentation for how a local agent can run a setup and production flow "asking permission, verifying, keeping files"
- Education/demo: showing supply-chain verification (SHA-256, locked packages) and take-preservation discipline in AI-assisted production

## Pros
- **Clear target audience:** the "make a film with an agent" workflow is written end to end (`AGENTS.md`, `START_HERE.md`, `TESTING.md`): consent first, then verification, then watching and redirecting.
- **Small, readable core:** ~107-file repo; core modules total roughly 600 lines of Python (cli 64, renderer 173, scene 146, geometry 83, output 37, ordered_v1 115) and 6 GLSL shaders
- **Works standalone:** no account, payment or cloud; runs offline locally after setup; outputs are PNG + silent WebM
- **Strict supply-chain approach:** independent SHA-256 fingerprints for release packages, locked wheels (`windows-build.lock`, `windows-runtime.lock`), signature and pip checks, only PyPI file hosts
- **Honest scope:** `API.md` states the engine's limits plainly (no transparent volumes, no image texture loader, no physical fluid system, no CPU-only mode, no custom shader plugin API)
- **Clear usage rights:** Apache-2.0 software/guides + CC BY 4.0 pictures; selling/exhibiting your own renders and sharing a modified world are spelled out with examples in `WHAT_CAN_I_DO.md`

## Cons
- **Very new and single-person:** opened on 21 December 2026 (2 days old), 99 stars, 28 forks; 3 commits + 1 bot commit, 1 open issue (`#3`, a request for Linux x64 support). Almost no maintenance/security history; the README says "AI-assisted development"
- **Tight platform and environment constraints:** Windows x64 only, CPython 3.14.10+ (the 3.14 line exactly) required; desktop OpenGL 3.3, depth textures and 4x samples required; no supported CPU-only film mode or device picker
- **Still pre-release:** version v0.1.0rc6 (prerelease) with a very shallow tag/branch history; no API stability, backward-compatibility or performance guarantees
- **Only Core source is in the repo:** the `Ashen Core` folder holds 107 files; the 8-second Bridge flight needs a separate 72 MB release asset (`Ashen-Bridge-0.1.0rc6.zip`) and separate docs (`BRIDGE.md`); someone cloning the repo cannot see the second film directly
- **Limited renderer features:** no transparent volumes, image texture loader, physical fluid or arbitrary shader plugin in the standard scene API; the `ordered_v1` module is only for trusted code and no studio tools are assumed
- **Heavy agent guide, narrow developer surface:** the repo is more an "instruction set for an agent" than a library; setting it up by hand without an agent means dense docs (PowerShell steps, licence/attribution rules), and automated coverage is limited to 12 renderer + 5 launcher + 3 ordered-pass tests
- **Silent films and limited output:** films include no audio track; users must add sound, music and external imagery themselves and clear the rights

## Repo health
- **Data as of 2026-12-23:** Stars: **99** · Forks: **28** · Open issues/PRs: **1** (new) · Last commit: **2026-12-22** · Latest release: **v0.1.0rc6** (2026-12-21, prerelease) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-23): **active** — a two-day-old repo that received its last commit 2026-12-22 and is driven by one author; "active" only shows fresh movement, not maturity or sustainability.

## Best practices
- **Scenario:** First setup → **How to use:** Instead of downloading the repo as a source archive, use the `Ashen-Core-0.1.0rc6.zip` (2.68 MB) from the release; compare its SHA-256 with the owner's independent fingerprint and the size on ashenengine.com; extract into an empty folder; run the `TESTING.md` steps in order, one PowerShell command at a time.
- **Scenario:** Directing a film with an agent → **How to use:** Give the agent the repo link and have it read `README.md` + `ONBOARDING.md`; tell it not to download/install/render without permission, to keep every take and to show a full-quality still first. For the Bridge flight, verify both ZIPs together.
- **Scenario:** Coding your own scene → **How to use:** Edit `build(t)` in `scene.py` with the `Scene`, `box`, `cylinder`, `Material`, `Camera.look_at` calls from `API.md`; render under a new name with `& $py -I -B .\scene.py "Take name"`, and don't delete the old script.
- **Scenario:** Changing the first film → **How to use:** Start with the paired exercises in `PICTURES.md`; copy `shot.py` and change controls like `RIM`, `HOUR`, `EYE`, `AIM` one at a time; compare a single frame without `--film` first, then render the full film under a new name.
- **Scenario:** When the system is unsuitable → **How to use:** If Python 3.14 is missing, `recover_python.ps1` may be used only with PowerShell 7 + user consent; if OpenGL 3.3 can't be verified, don't force rendering and stay with API/scene planning; don't change admin rights, PATH or drivers.
- **Scenario:** Rights check before sharing/enterprise use → **How to use:** Copy the attribution examples from `NOTICES.md` + `WHAT_CAN_I_DO.md`; mark changed files prominently, share pictures with the CC BY 4.0 credit, and carry USGS terrain data and third-party dependency licences separately.

## Alternatives
- **Blender (Python/bpy + CLI)** — a mature, free option with far broader rendering (textures, volumes, physics, particles) and a large community; choose it if a scene-file background render fits better than agent-only code generation
- **Three.js / React Three Fiber + headless Chromium** — if you want browser-based 3D scenes generated in code and captured as screenshots/video; runs cross-platform
- **Manim / Motion Canvas** — if the priority is animation and mathematical/technical explainer videos; stronger at 2D/vector storytelling than cinematic 3D lighting/shadows
- **POV-Ray / Mitsuba 3** — if you want physics-based offline rendering and research-grade quality; they have Python APIs and procedural scene support, but no agent guide/GUI
- **Godot / Unity headless** — if you need game-engine-level real-time 3D and tooling; heavier setup, but much higher community and maturity
- **Your own OpenGL/Python script** — if the need is one scene/output and you don't want the engine's limited API; the core is ~600 lines and readable as a reference

## Verdict summary
- ✅ **Use:** If you have a Windows x64 + Python 3.14 + OpenGL 3.3 setup and want to try making 5–8-second procedural 3D clips with a local coding agent, read/learn from a small OpenGL render core, or see an example of "an agent setting up and making a film with permission."
- ❌ **Skip:** If you need production-grade, maintenance-backed, cross-platform rendering infrastructure; it must run on macOS/Linux; you plan complex scenes with audio, textures, volumes or physics; or you don't want to trust a two-day-old, single-author rc release with critical work.
