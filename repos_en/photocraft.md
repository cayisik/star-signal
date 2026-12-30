# photocraft — open-source photo editor written from scratch in pure Rust, preserving Photoshop's layout and PSD files

**Repo:** https://github.com/storytold/photocraft · **Language:** Rust · **License:** Apache-2.0

## What does it do?
PhotoCraft is a "clean-room" rewrite of Adobe Photoshop: menus, shortcuts, panels, and tools mirror Photoshop, offering layers, masks, 16 live adjustment layers, layer styles, text, vector shapes, brushes, and real `.psd` read/write support. It is a fully native Rust app (not Electron) with GPU compositing on wgpu (Metal/Vulkan/DX12/WebGPU), runs offline, and requires no subscription or account. Native builds exist for macOS, Windows, Linux, FreeBSD, plus a self-hostable WebAssembly (browser) version. Because every action is a command, the same engine can be driven from the GUI, CLI, JSON control channel, and MCP server.

**Setup.** See [Cargo.toml](https://github.com/storytold/photocraft/blob/6b06462afe9f6871aa33aaf60be83b26f4c0d745/Cargo.toml) for the declared environment. Version constraint — `Rust 1.95`. The dependency list includes `craft`, `craft-font-catalog`, `craft-font-manager`, `craft-tracked` and `craft-ui-macros`.

## Use cases
- Trying subscription-free, offline photo/graphic editing for users accustomed to Photoshop's layout (opening, editing, and exporting layered PSDs)
- Opening `.psd` files, preserving layer/mask/adjustment-layer structure, and saving back (by the project's own benchmark, 307 of 309 test files look identical on round-trip save)
- Batch image processing: scripting curves, blurs, and format conversions via CLI/MCP
- Privacy-sensitive work: smart selection (Select Subject, Object Selection) runs locally instead of in the cloud
- Studying a Rust/WASM desktop editor architecture and tracking/contributing to the other "Craft" apps in the ArtCraft family

## Pros
- Unmatched Photoshop-compatibility ambition: shortcuts from ⌘J to ⇧⌘D, 72 tools, 16 adjustment layers, layer styles, and PSD round-tripping
- Completely local and open source: no account or subscription, API licensed under Apache-2.0 (README badge says MIT OR Apache-2.0), native packages on every platform
- Built for automation: ~990 registered commands; agents and scripts can drive the same engine via CLI and MCP
- Fast core: GPU compositing and multi-core filters; reviewers found box blur/Gaussian/levels results close to reference formulas
- Explosive momentum: launched September 30, 2026, ~85K stars in under 3 months, near-daily releases and commits

## Cons
- **Early alpha by its own admission:** the project ROADMAP puts "ready for real work" at ~45% and feature breadth at ~76%; it does not replace Photoshop for daily professional work
- **PSD limits:** complex files and some layer styles (e.g., an independent test wasn't sure whether drop shadow gets written back to PSD) can cause issues; exported PSDs aren't always reliably accepted by Photoshop
- **Missing ecosystem:** no generative AI features, Camera Raw, UXP/classifier plugins, or action compatibility; 15 tools are missing and typography depth is weak
- **Platform/edge issues:** Linux requires `xdg-desktop-portal` for file dialogs (otherwise you can't save); Wayland drag-and-drop doesn't open files; the web build lacks autosave/crash recovery, and CJK fonts aren't bundled (Chinese menus may show tofu boxes)
- **Maintenance risk:** only around since September 2026, ~6,223 open issues/PRs; smart selection quality is reported far behind Photoshop and output isn't pixel-identical — "command exists" and "behavior matches" are different things, which the project acknowledges in its own measurements

## Repo health
- **Data as of 2026-12-22:** Stars: **85,460** · Forks: **14,811** · Open issues/PRs: **6,505** · Last commit: **2026-12-22** · Latest release: **v0.24.6** (2026-12-10) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — last commit and push 2026-12-22, latest release 2026-12-10 (v0.24.6, 2026-12-10); opened on 30 September 2026, the project is still "early alpha" and carries 6,505 open issues/PRs.

**Development history.** The [30 commits examined on the default branch](https://github.com/storytold/photocraft/commits/6b06462afe9f6871aa33aaf60be83b26f4c0d745/) span 2 distinct dates from 2026-12-29 through 2026-12-30. Of these, 25 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

## Best practices
- **Scenario:** Verifying a PSD deliverable → **How to use:** Back up the original, open in PhotoCraft, inspect layers/masks/adjustments, save as `.psd`, and reopen in Photoshop (or Photopea) to compare.
- **Scenario:** Batch basic edits → **How to use:** Script via `photocraft-cli` instead of the GUI; run a pixel comparison on curves/levels output for one file before starting the batch.
- **Scenario:** Carrying over Photoshop habits → **How to use:** Don't relearn shortcuts; muscle memory like ⌘J/⇧⌘D works as-is, just check the ROADMAP/parity list upfront for missing tools.
- **Scenario:** Installing on Linux → **How to use:** Install `xdg-desktop-portal` + a GTK/KDE/GNOME backend first; try an XWayland session instead of native Wayland and open files from the menu.
- **Scenario:** Sensitive imagery → **How to use:** Use the local build instead of cloud editors; smart selection and filters stay on-device, and keep in mind the web version has no autosave.

**Worked example.** Round-trip a masked PSD with editable text. Check editability and independent masks alongside visual fidelity.

Related source — [ACCESSIBILITY.md](https://github.com/storytold/photocraft/blob/6b06462afe9f6871aa33aaf60be83b26f4c0d745/ACCESSIBILITY.md).

## Alternatives
- **GIMP / Krita** — if you want mature, reliable open-source editing for daily work (especially painting/RAW)
- **Photopea** — if you want to work with PSDs in the browser with no install; mature for years, with an online subscription tier
- **Affinity Photo** — professional, one-time-purchase Photoshop alternative (via Wine on Linux)
- **Adobe Photoshop** — if Camera Raw, generative AI, plugin ecosystem, and pixel-for-pixel parity are non-negotiable

## Verdict summary
- ✅ **Use:** You want to try a free, offline editor with a Photoshop layout, inspect PSD structure, script batch basic edits via CLI/MCP, or contribute to a Rust/WASM editor architecture.
- ❌ **Skip:** You need client deliverables, complex PSD interchange, professional workflows requiring Camera Raw/plugins/generative AI, or "install and forget" maturity — by its own account, the project is still in early alpha (≈45% ready).
