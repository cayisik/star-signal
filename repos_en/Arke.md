# Arke — Lag-free, GPU-accelerated Windows file explorer written in Rust and GPUI

**Repo:** https://github.com/Koimsurai/Arke · **Language:** Rust · **License:** AGPL-3.0

## What does it do?
Arke is an open-source file manager aiming to replace Windows File Explorer on Windows 10/11. Rendered with the Zed editor's GPUI UI library, it runs directory listing, sorting, thumbnails, search, and file operations off the UI thread, keeping the window responsive even in 100,000-file folders or over slow network shares. It maintains a filename index for local drives and offers a vertical sidebar with tabs, workspaces, dual-pane view, and Quick Look previews—packaged as a single small executable (x64/ARM64).

## Use cases
- Users on Windows working with thousands of small files (build outputs, log directories, archives) who want an explorer that doesn't freeze
- Searching the entire drive by filename in seconds, filtering by type/size/date, and searching inside files
- Working across many folders simultaneously with tabs, workspaces, and synchronized/comparison dual panes
- Browsing slow network shares, zip/7z/tar/RAR archives, and experimental SFTP/WebDAV/FTP connections
- Keyboard-first users and those needing screen reader support (tested with NVDA)
- Testing it as an optional, reversible default folder opener in place of Windows Explorer

## Pros
- Smoothness built into the architecture: GPU-virtualized list opens a 1,000,000-file folder in 2.5 seconds (per the developer's comparison table)
- Dramatic gains on small-file operations: sends 20,011 files to the Recycle Bin in 0.2s (vs. 22s in Explorer); parallel copy with one-step undo/redo
- Instant search via a local filename index ("Everything"-style syntax, `docs/search.md`)
- Modest system footprint claims: no telemetry, no accounts, no ads—only update checks and network locations you explicitly open
- Reversible deep Windows integration: registry changes are documented and cleanly reverted with `arke --restore-explorer` or uninstallation
- Rapid maturation: launched November 8, 2026, reaching 0.14.1 and ~22K stars in 6 weeks, with 40+ press/media mentions and READMEs in 10+ languages

## Cons
- Solo developer project (Koimsurai): all reviews and approvals bottleneck on one person; external pull requests are not accepted until 1.0—a risk for teams wanting to contribute
- Very young and fast-breaking releases: 0.x series shipped three releases between Dec 18–21 (0.14.0 → 0.14.1 → rc); every update carries regression risk
- Heavy open-issue load relative to stars: 747 open issues/PRs; bug reports and fixes may lag
- Windows 11 SmartScreen warnings: exes are not Windows code-signed (signed via SignPath), so antiviruses may block new releases. Fake download sites using the same name also distribute malware—use only GitHub Releases or Scoop
- Primarily a Windows product: Linux is preview/beta only, macOS does not exist yet, there is no plugin API, and it does not replace Open/Save dialogs in other apps by default
- Self-reported benchmarks: Explorer search is compared on folders Windows hasn't indexed; the "fast everywhere" claim needs independent benchmarking
- AGPL-3.0: free for home/work use, but modifying and distributing Arke or serving it over a network triggers source-disclosure obligations

## Repo health
- **Data as of 2026-12-22:** Stars: **23,236** · Forks: **923** · Open issues/PRs: **791** · Last commit: **2026-12-21** · Latest release: **v0.14.1** (2026-12-20) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — last commit 21 December 2026 (2026-12-21), latest release v0.14.1 on 20 December 2026; daily commit pace continues while the backlog grows to 791 open issues/PRs.

## Best practices
- **Pilot rollout:** Run the portable `arke.exe` from a folder before installing; leave "Open folders in Arke" off for a few days while testing on 100K-file directories, and only enable default replacement if satisfied. Revert anytime with `arke --restore-explorer`.
- **Safe downloads:** Only download from `github.com/Koimsurai/Arke/releases/latest` or `scoop bucket add arke https://github.com/Koimsurai/scoop-bucket`; verify the exe's SHA-256 against the release notes (and optionally run `gh attestation verify`). Do not trust sites like `arke-explorer.com`.
- **Antivirus exclusions:** If a corporate machine blocks a new release, exclude `arke.exe` and its install folder; if Arke fails to launch, inspect `%LOCALAPPDATA%\Arke\arke.log`.
- **Indexed search:** Enable the search service in Settings if you run full-disk searches often; the MFT journal is fast on local NTFS/ReFS volumes, while network shares have daily rescan limits (2M items, skipping snapshot folders).
- **Update discipline:** Don't test release candidates (rc) on your daily work machine; upgrade from stable to stable, and if something breaks, let Arke auto-rollback to the previous version (or add an antivirus exclusion and retry if blocked).

## Alternatives
- **Windows File Explorer** — if zero setup, full OS integration, and stability outweigh speed and you want minimal friction
- **Files** — if you want a more mature, community-backed alternative with broad plugin and cloud integration (where Arke's missing tags and deep integrations already live)
- **Everything (voidtools)** — if blazing-fast filename search alone is enough; Arke's search syntax was inspired by it
- **Total Commander / Directory Opus / XYplorer** — if you want dual-pane, keyboard-heavy commercial classics refined over decades
- **File Pilot** — another contender in the next-gen speed race; closed source, but benchmarked directly against Arke in its tables
- **Nautilus / Dolphin / Thunar (Linux)** — if native Linux file managers suffice once on Linux, where Arke is preview-only

## Verdict summary
- ✅ **Use:** You're tired of Windows 10/11 File Explorer lagging and freezing; responsiveness in huge or slow folders matters to you; you accept the risks of an early 0.x tool and can keep up with updates; and you want telemetry-free, AGPL-licensed, auditable open source.
- ❌ **Skip:** You can't entrust critical production workflows to a solo-developer project that doesn't accept external PRs; you can't deal with unsigned exes/SmartScreen; you expect fast bug fixes despite 747 open issues; your primary OS isn't Windows (Linux is beta, no macOS); or a plugin ecosystem or cloud/tagging features are mandatory.
