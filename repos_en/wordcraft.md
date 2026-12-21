# WordCraft — Open-source Microsoft Word alternative written in pure Rust (alpha)

**Repo:** https://github.com/storytold/wordcraft · **Language:** Rust (+ WebAssembly) · **License:** MIT OR Apache-2.0

## What does it do?
An open-source word processor that reads and writes .docx files with a familiar workflow including a ribbon UI, styles, tables, track changes, bibliography, and mail merge. No Electron/Tauri: the same Rust codebase is rendered on the GPU with egui across macOS, Windows, Linux, BSD, and the browser (WASM). Because every action is a command with an ID, the exact same 422 commands drive the ribbon, shortcuts, CLI, JSON control channel, and MCP server — meaning agents can drive the document too. Part of the ArtCraft team's "Crafting Apps" series; the project describes itself as **alpha**.

## Use cases
- Local, offline writing and document editing for those who don't want a Word subscription.
- Opening, editing, and exporting simple-to-moderate complexity .docx documents to PDF.
- Batch conversion: `wordcraft-cli convert report.docx report.pdf` (docx, pdf, odt, rtf, html, md, tex, txt, png).
- Agents/automation: generating documents, selecting text, and rendering pages via the MCP server and control channel.
- Working on platforms where Word isn't available such as Linux/BSD/RISC-V; trying it in the browser (WASM).
- Contributing to open-source office software: Rust, egui, OOXML, and PDF pipeline.

## Pros
- **True cross-platform:** Windows x64/arm64/x86 (MSI + portable), macOS universal DMG (signed and notarized), Linux x86_64/aarch64/riscv64 (AppImage, Flatpak, deb, rpm, tar.gz), FreeBSD, WebAssembly; CLI packaged separately.
- **Broad feature surface:** 422 commands; ribbon, styles, multi-level lists, tables, sections, headers/footers, table of contents, footnotes, bibliography (APA/MLA/Chicago/IEEE), track changes, comments, mail merge.
- **File support:** .docx read/write, legacy .doc import, .odt/.rtf/.html/.md/.tex/.txt, PDF export with selectable text; 27 UI languages.
- **Speed claim:** Cached paragraph layout; ~1.4 ms reflow per keystroke in a 188-page document (project's measurement).
- **Agent-friendly:** Command IDs, `wordcraft-cli mcp`, `--control` channel, verification without screenshots via `inspect_document`; directory sandboxing (`--automation-read-root/write-root`).
- **Engineering discipline:** ~800 tests, 8 CI workflows (Linux/Windows/FreeBSD/Nix/packaging/printing), SonarCloud, CodeRabbit, minisign-signed releases, and `SHA256SUMS.txt`.
- **Transparency:** ROADMAP and `docs/gaps.md` score their own gaps (readiness 60%, stability 50%, accessibility 35%, charts/SmartArt 3%).
- **Dual-licensed (MIT/Apache-2.0) and offline-first:** No cloud account, no data leaves your machine.

## Cons
- **Alpha and 60% by its own metric:** Self-estimated "ready for real work" at ~60%, ~55% for a professional's weekly work, ~63% for basic daily needs. Real-world .docx files are completely untested; charts/SmartArt/OLE objects can be lost on round-trips, pagination fidelity is 55%.
- **Stability and bug backlog:** 1,372 open issues, 1,257 open PRs; version number hit 0.15 in a month. Users on HN call it "too buggy even for alpha" and say "marketing is ahead of the product."
- **Charts/SmartArt/drawings nearly absent (3%):** Charts, SmartArt, OLE, and ink in Word docs are not preserved; "dropped" content in PDF exports is written to the log.
- **Weak printing and accessibility:** Native printing only arrived on October 12 with craft-print and is still listed as beta; UI accessibility is 35% (limited screen-reader/keyboard coverage).
- **No collaboration:** No real-time co-editing, cloud, version history, or mobile app; the web version is single-user static WASM.
- **AI-heavy development:** Roadmap is budgeted in "Opus 5.5 agent hours," and contributors include `claude` (134 commits). HN discussions debated whether the "clean-room" claim conflicts with training data and whether the project could be "AI slop"; code review depth and architectural stability are uncertain.
- **Massive community load:** 2,802 commits, 249 contributors, 1,524 merged PRs in 29 days — but the open backlog (1,372 issues + 1,257 PRs) far exceeds maintenance capacity; support depends on Discord.
- **Setup friction:** Rust compilation; separate `craft-i18n` checkout for translations; XWayland (drag-and-drop) or `WORDCRAFT_WAYLAND=1` on Wayland; GPU backend selection on Windows (`WGPU_BACKEND`).
- **Legal/commercial ambiguity:** Even if "clean-room" and OOXML compatibility are defensible, brand assets are outside the license (forks must remove them); legal review is recommended for enterprise use.
- **Ecosystem marketing:** Part of the ArtCraft series; concerns over "astroturfing" and future monetization were raised on HN.

## Repo health
- **Live (2026-12-03):** Stars: **18,905** · Forks: **5,244** · Open issues/PRs: **3,886** · Last push: 2026-12-03 · Latest release: **v0.19.1** (2026-11-25)
- Last commit: **November 5, 2026** · Stars: **17,325** · Forks: 4,777 · Open issues: **1,372** (2,629 figure includes PRs) · Open PRs: **1,257**
- Latest release: **v0.15.2 (November 5, 2026)**, 16 total · 2,802 commits · 249 contributors · 1,048 files · 15 crates · ~44.9 MB repo · ~17.5 MB Rust source
- First commit: October 6, 2026 · Assessment: **very active / high-velocity alpha** — weekly releases, CI and signed packages exist; however, community scale (issue+PR queue) outpaces project maturity.

## Best practices
- **Scenario:** Trying it out → **How to use:** Download the signed package (notarized macOS DMG), open with a sample document; make a copy before opening critical files and inspect `wordcraft.log` (problematic parts are logged there).
- **Scenario:** .docx compatibility → **How to use:** Open the document, export to PDF, open the same file in Word/LibreOffice and compare page count/layout; if it contains charts/SmartArt, accept the loss upfront or edit in Word.
- **Scenario:** Using in production → **How to use:** Use only on simple-to-moderate documents, pin weekly releases with auto-backup (recovery folder); cross-check critical legal/academic documents.
- **Scenario:** Generating documents with an agent → **How to use:** Restrict directories with `wordcraft-cli mcp --automation-read-root DIR --automation-write-root DIR`; verify output with `inspect_document`; do not expose the `--control` port to untrusted networks.
- **Scenario:** Batch conversion → **How to use:** Use `wordcraft-cli convert` for docx→pdf; inspect outputs individually and report "left out" lines from the log.
- **Scenario:** Contributing → **How to use:** Read `AGENTS.md`/`CLAUDE.md` rules, run `cargo xtask ci`, open an issue before large PRs; follow `docs/parity-checklist.md` and `docs/gaps.md`.
- **Scenario:** Updating → **How to use:** Use AppImage auto-update (zsync) cautiously; read release notes, and do not expect backwards compatibility in 0.x.

## Alternatives
- **LibreOffice Writer** — mature, free, broad .docx compatibility; heavy and dated UI.
- **Microsoft Word** — reference application and file fidelity; paid, closed-source.
- **OnlyOffice / Google Docs** — collaboration and cloud-first; online dependency.
- **Collabora Online** — self-hosted collaboration; requires server setup.
- **AbiWord** — lightweight word processor; maintenance has mostly stalled.
- **Typst / LaTeX** — structured, code-based documents; not WYSIWYG.
- **Apple Pages** — native on macOS, free; no Windows/Linux.
- **DeckCraft / GridCraft** — presentation/spreadsheet apps from the same team; similar maturity.

## Verdict summary
- ✅ **Use:** If you want to try an open-source, local, lightweight word processor; if your documents are simple-to-moderate in complexity; if you are looking for something Word-like on Linux/BSD/WASM; if you are building agent-driven document automation; or if you are willing to give feedback knowing it is alpha.
- ❌ **Skip:** If complex .docx files, charts/SmartArt, or precise pagination are critical; if you'd rely on it alone for legal/academic documents; if you need team collaboration and cloud sync; if screen-reader accessibility is mandatory; if you want a stable release, support, and SLAs; or if you expect a full drop-in Word replacement.
