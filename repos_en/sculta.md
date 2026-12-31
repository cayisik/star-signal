# sculta — lightweight, headless 3D modeling engine in pure Rust for AI agents via CLI/MCP

**Repo:** https://github.com/wrong-nebula/sculta · **Language:** Rust · **License:** GPL-3.0

## What does it do?
Sculta is a single-binary modeling engine that lets AI agents produce watertight 3D parts using a concise declarative language (`Sculta-Pipe`: `box(4, 2, 0.4) | cut(cyl(0.5, 1))`) instead of Blender's heavy Python API (`bpy`). It runs as a CLI, npm/WASM package, and 4-tool MCP server; reports model results as concise text (volume, genus/hole count, manifold status), exports to formats like GLB/STEP/3MF/STL, and renders GPU-free preview PNGs plus dimensioned SVG technical drawings. It launched in early December 2026 as "Forma" and was renamed a week later.

## Use cases
- Generating parametric mechanical parts—flanges, brackets, enclosures, adapters—with coding agents (exact dimensions, hole patterns, `mm` units)
- Producing print-ready watertight solids and exporting `.3mf`/`.stl`/`.step`
- Converting across 20 formats: including GLB, USDZ, FBX, STEP, and DXF/SVG 2D↔3D extrusion and cross-sectioning
- Fast trial-and-error in agent loops: rolling back failed booleans in strict mode and checking intersections/gaps with `lint`
- Generating previews via WASM in edge/serverless and air-gapped environments (Cloudflare Workers, browser, lambda)

## Pros
- Agent-friendly interface: semantic selectors (`top_rim`, `vertical`, etc.) instead of brittle vertex/face indices; concise `inspect`/`lint` reports make it easy for models to read and fix mistakes
- Small and dependency-free: pure Rust core, zero-new-dependencies claim, npm install takes seconds (verified in independent testing)
- Strict safety by default: on manifold CSG booleans, if a tool slips it rolls back the operation and exits with code 3; transactional snapshots
- Broad format support: import/export across 20 formats, unit and Y-up/Z-up conversion, multi-part scene preservation; analytic lifting (planes, cylinders, etc.) on simple STEP surfaces
- GPU-free production tools: 4-view studio PNG preview and dimensioned SVG blueprint in the same run

## Cons
- Very new and fast-changing: created December 2, 2026 (~34.6K stars in 19 days — exceptional growth rate, not maturity); frequent releases, version pinning required, PRs closed (contributions via issues only)
- README figures are vendor-measured and disputed in independent tests: downloaded WASM/native binaries measured larger than headlined (~1.7 MB WASM / ~4.1 MB native vs. ~0.8/~1.7 MB claimed), and token savings can invert on a cold agent (exploring `SKILL.md`/`spec` eats the budget if the language isn't preloaded)
- Not a true B-rep CAD kernel: double-precision polyhedral mesh kernel; STEP analytic lifting works well on simple surfaces, but real NURBS fillets require CadQuery/OpenCASCADE; round holes are sensitive to segment count (bump `segs` if fit is critical)
- Does not replace Blender: no sculpting, texturing/PBR rendering, rigging, or animation — those are left to separate companion projects; boolean edge cases and fuzz findings are ongoing (e.g., complex contour union issues)
- License constraint: GPL-3.0 (copyleft) — be careful when embedding the engine in a closed product; relaxing it (MIT/Apache) is being discussed in an issue, but the current license is GPL
- Surface inconsistencies: the `inspect` command is missing from the npm/WASM package (native only); on the MCP side, mind the host process's file-read boundary — the host process resolves paths named by the agent

## Repo health
- **Data as of 2026-12-22:** Stars: **35,454** · Forks: **2,713** · Open issues/PRs: **280** · Last commit: **2026-12-22** · Latest release: **v0.4.7** (2026-12-14) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and push 2026-12-22, latest release v0.4.7 2026-12-14; in the 20-day-old repo there are 35,454 stars and 280 open issues/PRs.

## Best practices
- **Generating parts with an agent:** Preload `SKILL.md`/`sculta spec` output into the agent first (it reverses the cold-discovery token cost) → run in strict mode via `npx -y sculta-3d eval --strict --out parca.glb --render onizleme.png`, and verify `WT=ok` and the expected `g=` (hole/genus) count.
- **3D printing:** Declare `units("mm")` → export STEP/3MF, run `sculta lint --json` to check for overlaps/contacts before slicing, and increase cylinder segments on critical holes.
- **2D to 3D:** `sculta convert logo.svg --extrude 5 -o isaret.3mf` — hole nesting is automatic; for laser/CNC, use `sculta-cad convert parca.step --section 0 -o kesit.dxf`.
- **Pin versions:** Lock installation to a specific release (e.g., v0.4.7) rather than tracking `main`; review the changelog on every upgrade.

Record outer dimensions, hole diameter and center before generating a perforated part. Inspect it from two angles after cutting. Reopen the export in the destination application and check the units and whether the hole passes through.

## Alternatives

- **[bob](https://star-signal.winternai.workers.dev/en/repos/bob/)** — A scriptable 3D engine with feedback for coding agents.
- **[GeoMeshy](https://star-signal.winternai.workers.dev/en/repos/GeoMeshy/)** — building 3D game assets in code.

## Verdict summary
- ✅ **Use:** An AI agent needs to generate many small, precisely dimensioned, watertight mechanical parts (flanges, brackets, enclosures) and self-correct from short text reports; GLB/STEP/3MF output in a lightweight serverless/edge environment is a must.
- ❌ **Skip:** You need full Blender scenes, animation/rigging, or artistic rendering; true NURBS CAD precision is required; the GPL-3.0 license doesn't fit your product; you can't tolerate weekly-release churn and 322 open issues.
