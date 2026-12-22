# VectorCraft — An open-source vector drawing app written from scratch in pure Rust, modeled after Illustrator's UI

**Repo:** https://github.com/storytold/vectorcraft · **Language:** Rust · **License:** Apache-2.0 (README: MIT or Apache-2.0)

## What does it do?
VectorCraft is a vector graphics editor modeled on Adobe Illustrator's layout, tools, panels, and shortcuts. Written from scratch in pure Rust by the ArtCraft team with no cloned code, it runs on macOS, Windows, Linux, FreeBSD, and in the browser (WebAssembly). It offers pen/selection tools, Pathfinder, gradients, an Appearance panel, advanced typography, 3D Revolve, a perspective grid, dimensioning tools, and SVG/PDF/`.ai` interchange. Its standout differentiator is being "agent-ready": every menu, tool, and panel is exposed to AI agents for drawing via a JSON control channel and MCP server, alongside a headless CLI for batch exports.

## Use cases
- Drawing posters, social media graphics, icons, logos, scientific figures, and diagrams (for users seeking a free Illustrator-like workflow)
- Running a native vector editor on Linux/Windows/macOS without giving up Illustrator muscle memory
- Having AI agents (Claude Code, etc.) draw and export directly inside the live app over MCP
- Batch-converting drafts to SVG/PDF/PNG from the command line (`vectorcraft-cli run --export`)
- Building a production pipeline around human-readable JSON `.vectorcraft` files that can be version-controlled like code
- Importing `.ai` (PDF-compatible and v7 layered), Affinity (`.af`), PSD/PSB, DXF, and EPS files and converting them to SVG/PDF

## Pros
- **Fast and lightweight:** Multithreaded SIMD rendering; per the maintainer's benchmark, 20,000 shapes render at full Retina resolution in ~27 ms while the UI stays at 120 fps. In an independent review, 1,000 objects ran at 60 fps in 4K using ~152 MB RAM
- **Faithful Illustrator ergonomics:** Shortcuts like V/A/P/M/L and commands like Cmd+G, Cmd+7, and Cmd+8 match Illustrator; lower switching cost than Inkscape
- **Solid geometry:** Exact curve booleans, unlimited undo, round-trip tests; "cannot perform this operation" dialogs are designed out
- **Broad format support and open license:** First-class SVG, PDF/PDF-X, `.ai`, EPS, DXF, EMF/WMF, PNG/JPEG/WebP, PSD write, Affinity read; MIT/Apache-2.0
- **Agent integration:** MCP server and JSON control channel; independent bloggers reported an agent drawing and refining figures from natural language
- **Very rapid development:** Created September 30, 2026; ~12K stars in roughly 3 months, with weekly or faster releases

## Cons
- **Still alpha:** The README's own assessment (November 30, 2026) estimates ~96% of menus/tools/assets present, ~79% feature depth, and ~65% "real-work readiness." These scores are self-reported, not independent
- **Unreliable `.ai` interchange:** Real-world `.ai` files can lose layer structure, hidden sublayers, groups, and fill-rule attributes; import bugs like `XR` (even-odd) errors remain open on real files. Risky for client `.ai` round-tripping
- **Missing pieces:** Remainder of 3D and Materials (Substance materials, shadows/advanced rendering), legacy Illustrator JSX scripts do not run; interaction fidelity (every modifier/micro-behavior per tool) is still incomplete; the November 30, 2026 README says all 57 raster effects are implemented, while sources conflict on CMYK (one review says it's absent, a user reports seeing CMYK in the color picker) — verify yourself before pre-press
- **High issue load:** 1,466 open issues; most are labeled parity/bug, with some coming from an automated "ticket-craft" bot. In a small, young team, this volume means not every report closes quickly
- **Rough MCP setup:** A Japanese review noted agents writing their own SVG instead of calling MCP or hitting parse errors in tool calls; MCP is desktop/CLI-only, unavailable in the browser build
- **Platform rough edges:** Drag-and-drop, clipboard, and tablet stylus pressure issues persist on Linux Wayland (XWayland works around them); the project flags itself as "in active development," so production stability should not be expected

## Repo health
- **Live (2026-12-22):** Stars: **12,693** · Forks: **5,900** · Open issues/PRs: **1,417** · Last commit: **2026-12-22** · Latest release: **v0.27.0** (2026-12-21) · Last push: 2026-12-22 · Archived: no
- Assessment: **active** — Last commit and push today (2026-12-22), latest release v0.27.0 came out yesterday (2026-12-21); stars slowly rose from 12,672 → 12,693 in 5 days, open issues/PRs declined from 1,466 → 1,417.

## Best practices
- **Testing an Illustrator migration:** Start on a new document first; import existing `.ai` projects and verify layers and effects are preserved **before saving**. Exchange files via SVG/PDF, and only try `.ai` when both sides are on the same version.
- **Drawing with an agent:** Install the CLI via `cargo install --path apps/vectorcraft-cli --locked`, launch the desktop app with `--control 7979`, and register MCP as `vectorcraft-cli mcp` using an absolute path. Verify the agent reads the tool schema (docs/mcp.md) instead of emitting raw SVG, and watch the result in the app.
- **Batch export:** Put rendering into CI/automation with `vectorcraft-cli run --in dosya.vectorcraft --export out.pdf` or `--export out.svg`, and use the `bench` subcommand for benchmarking. Since `.vectorcraft` is JSON, it is readable in git diff; track schema changes alongside versions.
- **Isolate risky workloads:** Keep print-ready CMYK jobs, complex `.ai` imports, and legacy script dependencies in Illustrator/Affinity; use VectorCraft for SVG/PDF work, screen graphics, figures, and agent experiments.
- **Platform choice:** Works smoothly on Windows/macOS; on Linux without a tablet or if you need Wayland drag-and-drop, switch Preferences › Linux Display Server to X11 (XWayland); if you hit Flatpak clipboard issues, use 0.25+.

## Alternatives
- **Inkscape** — mature, battle-tested, and the canonical SVG standard; if you're willing to learn a new workflow instead of Illustrator habits and want a long-established project
- **Affinity Designer** — for print-ready output, CMYK, and professional workloads (watch license pricing in Turkey; free edition options have been available since 2025)
- **Adobe Illustrator** — if client `.ai` interchange, JSX scripts, 3D/Materials, and Firefly are mandatory; $22.99/mo
- **Penpot / Figma** — if UI design and team collaboration are the primary focus
- **Graphite** — if a node-based (procedural) next-generation vector approach interests you (still in release candidate)

## Verdict summary
- ✅ **Use:** You want to create SVG/PDF posters, icons, diagrams, and figures for free in a familiar Illustrator-style interface; you want a native Illustrator-like editor on Linux; or you want to try driving a live vector editor via an agent over MCP or batch-exporting from the CLI.
- ❌ **Skip:** You need reliable .ai file round-tripping with clients, pre-press CMYK/color management is critical, or you depend on JSX scripts or full 3D/Materials support; you want zero-surprise mature software with a low issue count; or you expect browser-only MCP agent drawing.
