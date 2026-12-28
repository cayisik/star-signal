# DiskShelf — a Windows tool for comparing disk usage and organizing files

**Repo:** https://github.com/shark2385/DiskShelf · **Language:** Rust · **License:** MIT

## What does it do?
DiskShelf maps folders by size in a treemap. Compare scans to identify which folder grew, then inspect large files and verified duplicates.

## Use cases
- Trace a week of disk growth.
- Sort downloads into folders using rules.

## Pros
- Preview batch moves and renames.
- Verified Copy checks the destination while retaining the source.

## Cons
- The Windows x64 installer is unsigned. MSI requires an existing WebView2 installation.
- Scheduled scans require the app to be running. Some quarantined items may be ineligible for recovery.

## Repo health
- **Data as of 2026-12-28:** Stars: **110** · Forks: **8** · Open issues/PRs: **5** · Last commit: [2026-12-19](https://github.com/shark2385/DiskShelf/commit/97748ca82b7b22dbfa6dc4868ef3eba5a2121d38) · Latest release: none · Last push: 2026-12-19 · Archived: no · [GitHub](https://github.com/shark2385/DiskShelf)
- Assessment (2026-12-28): Version 1.0.3 is available. Keep a separate backup of important files.

## Best practices
- **Scenario:** First scan → **How to use:** Select Downloads with Ctrl+O.
- **Scenario:** Conflicts → **How to use:** Skip or number matching names in the preview.
- **Scenario:** Uninstall → **How to use:** Restore needed files from quarantine before removing the app.

## Alternatives
- **WinDirStat** — visualize disk usage.
- **dupeGuru** — investigate duplicate files.

## Verdict summary
- ✅ **Use:** If you want to track Windows disk usage and review proposed moves.
- ❌ **Skip:** If you require signed installers or scans while the app is closed.
