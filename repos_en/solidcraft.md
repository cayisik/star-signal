# solidcraft — open-source parametric 3D CAD written in pure Rust, with desktop + web + MCP support

**Repo:** https://github.com/tangency-labs/solidcraft · **Language:** Rust · **License:** Apache-2.0 (README: MIT OR Apache-2.0 dual-licensed)

## What does it do?
SolidCraft is an open-source CAD application offering a Fusion 360-style parametric 3D modeling workflow (constrained sketch → dimensions → extrude/revolve/fillet → editable timeline) powered by its own pure-Rust B-rep kernel. It runs on Windows, macOS, Linux, and in the browser (WebAssembly/WebGPU), and includes part, surface, sheet metal, plastic body, welded frame, assembly, technical drawing, rendering, and send-to-3D-printing-slicer capabilities. Its most distinctive feature: every UI operation is a JSON command, so AI agents can drive it via the CLI, Python, and built-in MCP server without mouse emulation; plugins run sandboxed in WebAssembly.

## Use cases
- Single-part / enclosure / bracket / box design and 3D printing (STEP, STL, 3MF, OBJ, glTF, OpenUSD import/export)
- Sheet metal parts (flange, bend, unfold, DXF flat pattern) and plastic body features (boss, snap-fit)
- Assemblies: joints, moving gears/cams, interference checking, exploded views, bill of materials (BOM)
- Generating parametric CAD via code/commands with an AI agent (MCP server + Agent chat panel)
- Embeddable CAD/geometry kernel or automation pipeline for a Rust application (headless CLI, Python)
- Reading FreeCAD (.FCStd) and Rhino files and exporting as STEP/URDF (robotics)

## Pros
- Permissive license: MIT OR Apache-2.0, suitable for commercial use; single `.sc` design file
- Zero-install browser trial + desktop app; four platforms: Windows/macOS/Linux/Web
- Identical command layer across UI, CLI, Python, and MCP — strong for agent-driven modeling and reproducible scripts
- Transparent accuracy benchmarks: `docs/oracle.md` reference part checks (90/90 passed report) and CI
- Rapid delivery: 0.1 → 0.69 in 2.5 months, nearly daily releases/nightlies
- Broad format support and FreeCAD/Rhino import bridging into existing workflows

## Cons
- Very young (launched October 2026) and all releases are `prerelease`; the project explicitly warns of breaking changes
- Massive issue load: 5,296 open issues + 1,656 open PRs; hard to track problems, with many issues looking like agent/automation-generated duplicates
- Geometry kernel is immature in independent benchmarking: on a drafted mold part, FreeCAD achieved 99.5% match / 1 rejected operation in ~2 min, while SolidCraft achieved 97.1% / 15 rolled-back operations in ~14 min (single run, directionally reliable)
- CAM, FEM/simulation, a mature technical drawing suite, and freeform surfaces are missing or brand-new (Forms arrived in 0.68)
- Sparse ecosystem: lacks FreeCAD's 20 years of tutorials/forums/macros, making troubleshooting harder when stuck
- Web version writes to browser storage; archiving important work without exporting is risky

## Repo health
- **Data as of 2026-12-22:** Stars: **22,507** · Forks: **3,289** · Open issues/PRs: **7,105** · Last commit: **2026-12-22** · Latest release: **v0.69.1** (2026-12-22) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and latest release v0.69.1 came out the same day (2026-12-22); stars rose from 22,411 to 22,507 in 1 day, open issues/PRs from 6,952 to 7,105.

## Best practices
- **First trial:** Open `solidcraft.io/app` in the browser → load a bundled sample design → change a parameter and watch the timeline rebuild → install the desktop build if you like it. A 10-minute evaluation is enough before installing.
- **Modeling with an AI agent:** Start the MCP server locally, token-protected and restricted to allowed folders (`docs/mcp.md`); give the agent the command list (`docs/features.md`) instead of freehand drawing, and require volume/mass checks at every step. Atomic command blocks roll everything back if an error occurs.
- **Version pinning:** Given the high prerelease velocity, pin a specific v0.x release for production work, commit `.sc` files to git, and verify that old files open with dimensions intact before upgrading.
- **Precision part verification:** Before trusting the kernel on critical parts, open the exported STEP in FreeCAD or another tool to compare volume, center of mass, and bounding box; keep FreeCAD as your primary tool for drafted/mold parts.
- **Print-ready jobs:** Model in SolidCraft for single parts + 3D printing → send directly to the slicer; if CAM, FEM, or formal drawings are needed, export STEP and finish the job in FreeCAD (history will be lost).

## Alternatives
- **FreeCAD** — if you need a mature geometry kernel, CAM/FEM/TechDraw, and a 20-year ecosystem; currently safer for production work
- **Onshape / Fusion 360** — if cloud collaboration, mature assemblies, and official support are mandatory (closed-source/subscription)
- **CadQuery / build123d** — if Python-only, headless parametric CAD and automation are sufficient
- **OpenSCAD** — if simple, code-based, deterministic modeling and STL output are enough (no complex surfaces/fillets)
- **SolveSpace** — if you want an ultra-lightweight, constrained-sketch-focused desktop parametric modeler
- **Plasticity** — if you want a freeform/design-focused commercial yet affordable alternative

## Verdict summary
- ✅ **Use if:** You want to learn free, open-source parametric CAD or model parts/enclosures for 3D printing; you want to experiment with CAD automation via AI agents or scripts; MIT/Apache licensing and a single-file portable design format matter to you.
- ❌ **Skip if:** You need production-pipeline outputs like CAM, FEM, mature technical drawings, or complex freeform surfaces; you require a stable API/file format and low issue volume; you don't want to get stuck without ecosystem/community support.
