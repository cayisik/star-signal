# rune — Anomaly's GPU-based native Rust UI framework with its own renderer, text stack, and springs

**Repo:** https://github.com/anomalyco/rune · **Language:** Rust · **License:** MIT

## What does it do?
Rune is a native UI framework written in Rust by the OpenCode team (Anomaly). It runs from a single codebase across macOS, Windows, Linux, iOS, and experimental web targets, featuring its own GPU renderer (Metal on Apple, wgpu elsewhere), a Taffy-based layout engine, a Parley-based text stack, and spring animations. Its standout capability: every app can run headlessly—a coding agent can render the UI to PNG and dump the element tree to verify its own work. Installation pins to a specific `dev` git revision: `rune = { git = "...", rev = "<dev rev>" }`; for the CLI, use `cargo install --git ... rune-cli`.

## Use cases
- Writing native apps in Rust targeting desktop + mobile + web from a single codebase (OpenCode Desktop and Hex are being ported onto it)
- Having a coding agent build UI and automatically verify the output via PNGs, element trees, and scripted input
- Building tools where spring animations and 120 Hz fluidity are part of the product's "feel"
- Replacing an Electron/Chromium shell with a lightweight native shell (targeting lower memory and bundle size)
- Producing signed desktop bundles with the `rune-kit` component library and `rune bundle`
- Tools integrating GPU surfaces and media/`NativeSurface` inside their own shell (overlays/HUDs/trays)

## Pros
- Agent-first dev workflow: build artifacts can be verified headlessly with `--snap` (PNG), `--tree` (rect tree), and `--script`
- Broad target reach: macOS, Windows, Linux, Android, (in-progress) iOS, and experimental web from one codebase; built-in `rune-kit` and a live component gallery
- MIT license, claimed zero vendored crates, pin consistency checks via `check_rune_pins.py`, `rune dev` hot reload, and `rune bundle`
- Real production usage within the editing/agent ecosystem (Anomaly products); fast turnaround—issues are often closed within hours
- Claimed substantial memory savings over Electron thanks to its custom renderer (~192 MB on M4, ~3.7× less)
- Fast feedback loop via issues (even though PRs aren't accepted, maintainers/agents fix issues quickly)

## Cons
- **No releases, pre-release:** no published GitHub releases or tags; crates.io only holds `0.0.0-dev.N` snapshots. Usage relies on git rev pins and a `[patch.crates-io]` block for vendored forks—pin management is brittle
- **Very young and volatile API:** repo opened October 22, 2026; 1,600+ commits in 2 months. Breaking changes are frequent, making it risky for long-lived production projects
- **Test and code-quality debate:** HN discussions (November 2026) highlighted "no tests" and "hundreds of code smells, hard to maintain," while defenders point to rapid iteration. An independent review also notes there are no mandatory boundaries/CI gates in the middle layer
- **PRs are not accepted:** contributions are issue-only; you can't submit external patches and must leave fixes to the maintainers' agents
- **Platform GPU issues:** Vulkan device loss on Linux without automatic fallback to GL (issue #11032), disappearing text in GPU mode on Windows, reports of 120 Hz macOS displays dropping/skipping to 60 fps (#204), and initial shader compilation taking 10+ minutes on older/Raspberry Pi GPUs (#10364)
- **Docs and demos:** no live web demo; README and documentation can lag behind fast-moving code; setup friction on Windows such as missing `dxcompiler.dll`/`d3dcompiler_47.dll`

## Repo health
- **Data as of 2026-12-22:** Stars: **13,662** · Forks: **614** · Open issues/PRs: **198** · Last commit: **2026-12-22** · Latest release: **none** · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and last push 2026-12-22; despite 13,662 stars and 614 forks there is still no release; daily commit pace continues on the dev branch.

## Best practices
- **Agent-driven UI dev:** Give your agent `"Build me a X with Rune (github.com/anomalyco/rune). Start from examples/hello and check your work headlessly."`; start from `examples/hello`, `examples/README.md`, and `crates/rune/README.md`, and verify every change with `--snap` + `--tree`.
- **Pin management:** Pin the `dev` revision to a specific commit SHA; ensure all rune entries (including companion crates) share the same URL and `rev`; run `scripts/check_rune_pins.py` before every upgrade.
- **Rapid prototyping:** `cargo install --git https://github.com/anomalyco/rune --rev <dev rev> rune-cli` → `rune new my-app` → `rune dev` → `rune bundle` for single-command scaffolding, live reload, and packaging.
- **Escape hatches for GPU issues:** On Vulkan device loss on Linux/Apple Silicon, set `RUNE_GPU_BACKEND=gl`; if GPU fails to start on Windows, fall back to the CPU renderer in app settings; Windows GNU toolchains require MSYS2 binutils (`dlltool`).
- **Contributions and feedback:** Don't open PRs; file bugs/requests as issues with platform + GPU + reproduction steps, and report security vulnerabilities privately via `SECURITY.md`.

## Alternatives
- **GPUI (Zed)** — if you want a desktop-focused framework with published releases/crates.io packages and years of production proof like Zed/Delta; mobile/web reach isn't as broad as Rune's
- **egui** — if you want to spin up mature, stable tool/panel UIs quickly; not focused on native look or springs
- **Iced** — if you want a classic desktop app with Elm architecture and a more settled ecosystem
- **Slint** — if you want a declarative DSL and lightweight embedded targets (GPL/commercial licensing options)
- **Makepad** — if you want a live shader/`script_mod!` design loop and mobile coverage
- **Tauri / Electron** — if using web technologies with your existing team and libraries is sufficient

## Verdict summary
- ✅ **Use if:** You want an MIT license and are building a tool or prototype where an agent works on the UI using headless PNG/tree verification; you can tolerate git pin management and breaking changes for now; you're close to the Anomaly ecosystem.
- ❌ **Skip if:** For customer-facing products requiring a stable API, release pipeline, test coverage, and long-term production support; if you need to contribute via PRs; if Linux Vulkan/Windows GPU compatibility on servers or weak GPUs is critical; if your team is unfamiliar with Rust and GPU UI frameworks.
