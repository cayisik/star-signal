# bloodshot — a code-first film studio written in Blood that compiles each film to a single ~5 MB native binary instead of clicking through five apps

**Repo:** https://github.com/anomalyco/bloodshot · **Language:** C · **License:** MIT

## What does it do?
Bloodshot is a studio that writes the film in code instead of clicking through five different apps: 3D modeling and textures, path tracing, simulation and FX (fluids, fire, fracture), 2D motion graphics and compositing, multi-track editing and sound mixing all live in one codebase. Each film compiles to a single ~5 MB native binary with no third-party runtime libraries, and every frame renders independently with deterministic output — so you can preview, verify or split any frame across machines in any order and get the same pixels and audio. Picture and sound sit on one beat grid, and agent-friendly tools (`catalog`, `--pick`, `--set`, `measure`/`qa`) keep iteration fast.

## Use cases
- Short-film and animation production: write the 3D scene, textures, camera and light as a `.blood` file and render it as one binary
- Code-driven product visuals: path-traced studies like the 160-line Celadon example, tweaking parameters live with `--set`
- 2D/kinetic typography and compositing: layers, masks, planar/point tracking, custom GPU shaders, linear EXR plates
- Sound and mastering: synthesize foley and music on the same beat grid, trigger sample kits, duck music under dialogue, master to BS.1770-4 loudness
- Effects and simulation: fluids, splashes, shallow water, fire and smoke, fracture, procedural trees, particles, electrical arcs, character rigging with lip-sync visemes
- Distributed, verifiable rendering: produce frames on different machines/in any order and verify the deterministic output with QA

## Pros
- One codebase, one binary: modeling, rendering, simulation, editing and sound together; a film is a ~5 MB native binary with no third-party runtime, and every frame is independent and deterministic
- Strong rendering core: hardware-accelerated MetalRT on Apple Silicon, OpenPBR materials, dispersion, subsurface scattering, depth of field and shutter motion blur, AgX/OCIO film-stock grading
- Fast iteration and agent-friendliness: millisecond CPU checks for clipping/overlaps/pops, `--pick` pixel inspection, `catalog` API search, `measure`/`qa`, and typed parameters via `--set` without recompiling
- Practical install paths: signature-verified install script for macOS arm64/Linux x86_64, a Homebrew tap and an Arch AUR package; `bloodshot update` follows your install channel
- Rich built-in capability: SDF sculpting/booleans up to 1024³, 16-bit procedural PBR textures, HDR environments, glTF/GLB import/export, H.264/HEVC/ProRes/EXR output
- MIT-licensed and documented: a first-film guide, architecture notes, a glossary and example films (Celadon, Copper Relay) in the repo; security issues are reported privately

## Cons
- Early and explicitly incompatible: the README warns it is 0.1.0 and "will change a lot, with no backward compatibility before 1.0," pinned to Blood 0.0.23, with a new language curve and 37 open issues
- Narrow platforms: standalone builds exist only for macOS arm64 (15+) and Linux x86_64; Windows x64 is experimental and needs headless setup or a source build
- Very new with a small team: created December 25, 2026, with 6 contributors and 4,009 stars in two days — attention is large, but there is no maintenance track record yet
- Language lock-in: films depend on the Bloodshot-specific `bloodshot.*` API and a pinned Blood toolchain; the ecosystem and community are small
- Heavy workloads: CPU/WGSL rendering off the MetalRT path, large SDFs and simulations need strong machines and disk; examples span from a single 1080p frame to a full film
- Pipeline fit takes work: Open Image Denoise is optional, and OCIO/LUT stages plus custom formats (EXR) must match your production pipeline

## Repo health
- **Data as of 2026-12-27:** Stars: **4009** · Forks: **192** · Open issues: **37** · Last commit: [2026-12-27](https://github.com/anomalyco/bloodshot/commit/dfe2abf852339e7c2056ac90ac8e8c3a20b64364) · Latest release: [v0.1.1](https://github.com/anomalyco/bloodshot/releases/tag/v0.1.1) (2026-12-25) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/anomalyco/bloodshot)
- Assessment (2026-12-27): **active but very early** — created December 25, v0.1.1 released the same day and still committing on December 27; 4,009 stars show the interest, but the 0.1.x no-backward-compatibility warning is explicit.

## Best practices
- **Scenario:** Writing a first film risk-free → **How to use:** Follow `skills/bloodshot/references/first-film.md`, study the Celadon/Copper Relay examples, build one still (`./scripts/bloodshot build celadon`, then `--still target/cup.png --at f57`) and inspect pixels before rendering the full film
- **Scenario:** Tweaking a parameter quickly → **How to use:** Change typed parameters without recompiling, e.g. `--set glaze=0.4 --set key_width=4.8`; inspect with `--pick` and measure renders with `measure`/`qa`
- **Scenario:** Picture–sound sync → **How to use:** Put both on the same `BeatGrid` (e.g. contact on beat 3 of a 120 BPM grid with a 64 ms ramp); apply dialogue ducking and BS.1770-4 mastering in the mix stage
- **Scenario:** Shared/distributed rendering → **How to use:** Treat every frame as deterministic: render frames on whichever machines/in whichever order you like and compare outputs with `qa` — the same input must give the same pixels and audio

## Alternatives
- **Blender** — if you want a mature, free GUI for modeling/rendering/compositing with a huge community; no click-free, deterministic single-binary film workflow beyond Python
- **Houdini** — if procedural simulation depth (fluids, fracture, particles) comes first; it is paid and heavy, and films do not compile to one file
- **Manim / Motion Canvas** — if 2D math/animation and code-driven repeatability are enough; no 3D path tracing, simulation or sound mastering
- **Unreal Engine (Movie Render Queue)** — if real-time 3D, ready templates and a large ecosystem come first; no code-first single binary or agent tooling

## Verdict summary
- ✅ **Use:** If you want to write film as code, have every frame deterministic and reproducible on other machines, tweak parameters with agent-friendly tools and ship one binary — especially on macOS arm64/Linux x86_64.
- ❌ **Skip:** If you do not want to lock your pipeline to a pre-1.0, explicitly incompatible language pinned to Blood 0.0.23; if you expect a ready Windows CLI; or if you need a click-driven GUI with a mature ecosystem.
