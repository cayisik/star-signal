# bob — A scriptable 3D engine with feedback for coding agents

**Repo:** https://github.com/Bndrwe/bob · **Language:** Python · **License:** MIT

## What does it do?
Bob is a small engine that lets AI agents produce 3D models, images and animations from short scripts. The agent writes a script; Bob reports for each part whether it is a closed solid, its holes, volume, and parts that almost touch. The agent fixes its mistakes from these checks. Results can be exported for Blender, 3D printing, CAD, game engines or the web.

## Use cases
- Prepare parts such as a 25 mm pipe clamp as STL.
- Compare a product image under different lights and materials.
- Produce 20 variants of a part in one run.
- Prepare rigged, animated GLB files for a game.
- Build scenes with physics, such as a brick wall coming down.

## Pros
- **One small program:** about 1.2 MB with no dependencies.
- **Measurable feedback for agents:** the error line, gap distance and solid check come back as text.
- **Many output formats:** GLB, STL, OBJ, 3MF, STEP, USDZ, and FBX through a separate program.
- **Two rendering paths:** realistic path tracing or `--fast` for drafts.
- **MIT licensed;** the installer verifies SHA-256.

## Cons
- **Not a hand-editing tool:** shaping with a mouse needs a separate program such as Blender.
- **Windows and macOS builds are experimental:** the Linux file is the one best proven.
- **The graphics card is separate:** you need `bob-gpu`; AMD support is experimental, and fur and weather render on the CPU.
- **The speed claim is its own:** 252x faster than Blender on average comes from Bob's own 31-part test.
- **Slow on heavy joins:** simplifying an overlapping 17k-face example took 77 seconds ([#319](https://github.com/Bndrwe/bob/issues/319)).
- **No engineering approval:** a closed solid does not prove that a part is strong or correctly sized.

## Repo health
- **Data as of 2026-12-30:** Stars: **5,081** · Forks: **483** · Open issues/PRs: **82** · Last commit: [2026-12-30](https://github.com/Bndrwe/bob/commit/7f6ec91789a6b6bdeeca2f5eba9dc5691e41cf2f) · Latest release: [v1.4](https://github.com/Bndrwe/bob/releases/tag/v1.4) (2026-12-30) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/Bndrwe/bob)
- Assessment (2026-12-30): **very active** — opened on December 18, 2026 and already at 1.4; new binaries on main become releases automatically. The documentation was reviewed; no model was produced.

## Best practices
- **Scenario:** Printed part → **How to use:** Give the agent real sizes in millimetres, add `assert clearance` and measure the STL again in the slicer.
- **Scenario:** Visual draft → **How to use:** Use `--preview` first, then `--fast`; save path tracing for the final frame.
- **Scenario:** Making variants → **How to use:** Ask for a batch instead of separate calls; the README says this cuts tokens per model by more than half.
- **Scenario:** Reproducing results → **How to use:** Store the script and Bob version together and compare results before updating.

## Alternatives
- **OpenSCAD** — If you want parametric mechanical parts and a settled language.
- **Blender** — If you need hand modeling and full scene control.
- **sculta** — If you want to compare another Rust modeling engine for agents.

## Verdict summary
- ✅ **Use:** If you want an agent to produce parts you describe in conversation and correct its own geometry mistakes.
- ❌ **Skip:** If you need mouse-based modeling or production-approved engineering calculations.
