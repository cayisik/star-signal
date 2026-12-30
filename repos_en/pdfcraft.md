# PdfCraft — open-source PDF reader and editor written from scratch in pure Rust

**Repo:** https://github.com/storytold/pdfcraft · **Language:** Rust · **License:** Apache-2.0

## What does it do?
PdfCraft is a desktop PDF reader and editor written in pure Rust, positioned as a free, open-source alternative to Adobe Acrobat. It handles PDF viewing, text search, page organization (merge, split, rotate), annotations, form filling, signing, encryption, redaction, and light text editing in a single app; it runs on macOS, Windows, Linux, FreeBSD, and the web. The same capabilities are exposed to AI agents via `pdfcraft-cli` and an opt-in MCP server, with no account, telemetry, or cloud required.

**Setup.** See [Cargo.toml](https://github.com/storytold/pdfcraft/blob/58b865115e42fe941dddc5390461ee21bd1e87f5/Cargo.toml) for the declared environment. Version constraint — `Rust 1.95`. The dependency list includes `craft`, `craft-markdown`, `edit-session`, `craft-ui` and `craft-quit`.

## Use cases
- Everyday PDF reading, note-taking, form filling, and signing on platforms without Acrobat like Linux/FreeBSD
- Merging, splitting, reordering, and rotating pages in contracts, invoices, and reports
- Permanent redaction on sensitive documents (removing underlying extracted text as well) and checking for "fake redactions"
- Agent workflows: letting Claude or other AI agents read PDFs, add comments, and fill forms via `pdfcraft-cli mcp`
- Batch operations: running scripted PDF pipelines via `pdfcraft-cli run --script steps.json --root ./work`
- Embedding PDF automation into your own Rust app via the `pdfcraft_automation::Automation::call` API

## Pros
- Local and fast: single native binary, no account/telemetry/cloud, works offline
- Safe saving: normal saves write incremental updates without corrupting original bytes, writes are atomic, and undo history is deep
- Strong rendering: kerning, ligatures, right-to-left text, vertical CJK, color emoji; claims 0 crashes across pdf.js's 983-file test corpus
- Agent-friendly: CLI, opt-in MCP server, and JSON-Schema tool table; file access can be restricted with `--root`
- Broad platform support: prebuilt releases for macOS, Windows, Linux (AppImage/Flatpak/deb/rpm), FreeBSD, and web
- Very active development: over 24,000 stars in 3 months since creation (Sep 30, 2026), latest release v0.23.2, nearly daily commits

## Cons
- The project explicitly calls itself **alpha**: as of October 2026, 57% of target features and ~55% of daily workflow readiness; editing existing text (30%) and OCR (15%) are very weak
- High issue load: 4,557 open issues/PRs — the cost of moving very fast; serious bug reports exist (redacting a scanned page shrinking the file to ~1.3 KB, ~16 GB RAM on a 186 MB / 9,445-page PDF, print crashes, wrong text order in multi-column layouts)
- Weak conversion: no Office-to-PDF import; PDF→Word/HTML export breaks layout (loss of tables, bullets, headers/footers)
- OCR is Latin-alphabet (English) only; bug reports exist for RTL scripts like Arabic/Hebrew, and no full XFA forms support
- MCP security: without a root directory (`--root` / `--automation-*-root`), agent filesystem access is unrestricted; privacy notes also include local username being written into metadata when adding comments
- Brand/logo (ArtCraft) license is not open source; forks must remove logos. Name confusion also occurs with the JS/WASM project `pdfcrafttool`

## Repo health
- **Data as of 2026-12-22:** Stars: **24,187** · Forks: **8,162** · Open issues/PRs: **4,582** · Last commit: **2026-12-22** · Latest release: **v0.23.2** (2026-12-02) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and last push on 2026-12-22, latest release v0.23.2 came out on 2026-12-02; opened on 30 September 2026, the repo reached 24,187 stars and daily commit pace continues.

**Development history.** The [30 commits examined on the default branch](https://github.com/storytold/pdfcraft/commits/58b865115e42fe941dddc5390461ee21bd1e87f5/) span 2 distinct dates from 2026-12-28 through 2026-12-29. Of these, 10 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

## Best practices
- **Editing risky documents:** Always work on a copy before redacting or doing heavy text edits; verify redactions on scanned (image-based) PDFs with a separate tool.
- **Validating critical output:** Before delivering encrypted or converted outputs (Word/HTML), open them in Acrobat or another reader to check for layout breakage.
- **Agent integration:** When starting MCP, lock access to a single directory with `--automation-read-root` and `--automation-write-root` (or `--root`); use only on safe, backed-up folders.
- **Batch jobs:** Run the CLI with `--script steps.json --root ./work --report` and verify each step's outcome from the JSON report.
- **Large files:** Watch memory usage on multi-page PDFs over 100 MB; if it freezes or bloats, split into `info`/page-level CLI operations or switch to another reader.

**Worked example.** Annotate a PDF copy and reopen elsewhere. Verify selection, page order and annotation coordinates independently.

Related source — [ACCESSIBILITY.md](https://github.com/storytold/pdfcraft/blob/58b865115e42fe941dddc5390461ee21bd1e87f5/ACCESSIBILITY.md).

## Alternatives
- **Okular / Evince** — mature, battle-tested tools if you only need reliable viewing and annotation
- **LibreOffice Draw** — if you need simple PDF editing and Office→PDF conversion
- **Stirling-PDF** — if you want server/self-hosted batch PDF operations (merge, split, OCR)
- **Sumatra PDF** — lightweight, mature reader proven on large files on Windows
- **qpdf / pdfcpu** — for reliable command-line page and encryption operations only
- **Adobe Acrobat / PDF Expert** — if existing-text editing, OCR, XFA forms, and enterprise signing are required

## Verdict summary
- ✅ **Use:** You want a free, local, open-source PDF reader/editor with redaction and agent integration; you plan to do non-critical everyday work on backed-up files; you want an Acrobat alternative on Linux/FreeBSD.
- ❌ **Skip:** You need guaranteed accuracy on legal or financial documents (alpha + critical bug reports); you require strong existing-text editing, non-English OCR, or lossless Word conversion; you expect low issue load and mature stability; you don't want to grant agents unrestricted filesystem access.
