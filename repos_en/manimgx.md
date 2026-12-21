# manimgx (ManimGX) — An agent-first fast animation engine running Manim's Python API on a Rust+GPU backend

**Repo:** https://github.com/academa-labs/manimgx · **Language:** Rust + Python · **License:** MIT (own code); native wheels bundling x264 are GPL-3.0-or-later as a whole

## What does it do?
An animation engine compatible with the API of Manim Community Edition (the community fork of the library behind 3Blue1Brown's math animations). You write scenes in Python just like in Manim, and the Rust + wgpu engine renders them on the GPU to produce MP4. Claimed speedups: 90.6× faster than ManimCE, 11.5× faster than ManimGL, and 18.7× faster than Blender Workbench (a 36.2s video rendered in 3.08s on an M4 Pro). No LaTeX/FFmpeg installation is required (Typst is embedded), and it also runs in the browser (Pyodide + WebGPU). Target audience: coding agents — via llms.txt, a typed API, and `manimgx inspect` (storyboard + layout checks).

## Use cases
- Fast production of math/science explainer videos (3Blue1Brown style)
- Agentic content pipelines: prompt → Python scene → MP4 (with Claude Code/Codex/Cursor)
- Educational materials: lecture videos, slide-like presentations (`manimgx present`)
- Speeding up or migrating existing ManimCE projects (most code works by changing `manim` → `manimgx`)
- Web-embedded animations: browser-side rendering via the npm package with no server required
- Environments where LaTeX/FFmpeg cannot be installed: school machines, CI, Windows

## Pros
- Serious speed: GPU rendering, 1080p60 MP4 in seconds; a practical iteration loop for agents
- Easy installation: `pip install manimgx`, no system dependencies; LaTeX/FFmpeg/Typst embedded (65–110MB)
- Agent-first design: llms.txt instructions, fully typed API (catching errors with ty), visual verification via `manimgx inspect`, built-in agent skill in the repo
- 2D + 3D combined: surfaces, meshes, moving cameras + text/equations/plots; PBR lighting adapted from Filament
- ManimCE API compatibility: existing Manim knowledge/code largely carries over; manim-voiceover and manim-slides capabilities built in (`self.say()`, `present`)
- Engineering discipline: comparative render corpus against CE, benchmark regression gate, coverage badge, cross-platform CI

## Cons
- v0.1.x and open-sourced only days ago; API is "largely" compatible — behavioral differences exist (quality flags change, LaTeX packages/`\def` don't convert to Typst, plugin dependencies break)
- Benchmarks are self-published: single machine (M4 Pro), single scene set; not independently verified; speedup ranges from 6× to 130× depending on the scene
- License nuance: own code is MIT, but wheels bundling x264 are GPL-3.0-or-later as a whole — legal review is mandatory if you plan commercial/closed distribution
- Requires Python 3.13+; projects on older Python versions cannot use it
- Young ecosystem: lacks ManimCE's accumulation of plugins/examples; small community (1.3k stars); long-film performance on Windows is not gated in tests (software GPU cost)
- Controversy in team history: in June 2026, their closed-source browser editor drew criticism on HN/Reddit as "rewriting and closing open source"; the team explained they wrote the engine from scratch — even though this repo is MIT open source, community skepticism persists

## Repo health
- **Live (2026-12-03):** Stars: **2,992** · Forks: **214** · Open issues/PRs: **42** · Last push: 2026-11-30 · Latest release: **v0.1.1** (2026-10-07)
- Last commit: Oct 15, 2026 (today) · Stars: ~1.3k · Forks: ~85 · Open issues: 0 · Open PRs: 8
- Latest release: v0.1.x (Oct 2026; published on PyPI + npm) · 190 commits · Team has been developing for ~7 months, public launch Oct 10, 2026
- Assessment: **active but very young** (0 open issues + heavy CI/test infrastructure show serious maintenance; however, v0.1.x and API maturity are not yet proven)

## Best practices
- **Scenario:** Fast explainer video generation with an agent → **How to use:** Point the agent to `https://manimgx.academa.ai/llms.txt` and say "Install ManimGX, create a 3D animation about X, and open it"; on every iteration, have it check storyboard and layout issues (clipped content, overlapping text) with `manimgx inspect`
- **Scenario:** Migrating an existing ManimCE project → **How to use:** First read the difference list on the "Coming from Manim CE" page; replace `import manim` → `import manimgx as m`; update quality flags (`-ql` → `-r` + `--fps`); if you have custom LaTeX packages, test Typst conversion and stay on CE if it fails
- **Scenario:** Enterprise/commercial use → **How to use:** Clarify the license: own code is MIT, but because the native wheel includes x264, it is GPL-3.0-or-later as a whole; consult legal if you plan to distribute it in your product (impact is limited if you only distribute video output)
- **Scenario:** Performance decision → **How to use:** Measure speedup claims with your own scenes on your own hardware (the `benchmarks/` folder contains the scenes); be prepared for software GPU cost on Windows for long films
- **Scenario:** Interactive animation on the web → **How to use:** Run the scene in the browser with `npm install manimgx` (Pyodide + WebGPU); embed on the page without a render server; plan a fallback for browsers without WebGPU

## Alternatives
- **Manim CE (manim)** — mature, huge community, full LaTeX and plugin support; if you rely on custom LaTeX packages/plugins and speed isn't critical
- **ManimGL (3b1b/manim)** — Sanderson's version with experimental features; if you want close parity with the 3b1b workflow
- **Motion Canvas** — TS/JS-based animation in the browser; if you don't want Python
- **Remotion** — video generation with React; if you want to stay in the web tech ecosystem
- **Blender (Python API)** — general-purpose 3D; not math-explainer focused and heavy setup

## Verdict summary
- ✅ **Use:** If you're generating fast explainer videos with agents; don't want to install LaTeX/FFmpeg; have an existing ManimCE codebase and want speed; need to render animations in the browser or CI; or are building mixed 2D+3D math visualizations
- ❌ **Skip:** If you have a ManimCE project that depends on plugins or custom LaTeX packages; can't use Python 3.13+; require exact behavioral parity (v0.1.x); plan closed-source distribution without reviewing the GPL license; or expect independently verified benchmarks and a mature ecosystem
