# Sweep — Mac storage monitoring with review before removal

**Repo:** https://github.com/Lunarion31/Sweep · **Language:** Swift · **License:** GPL-3.0

## What does it do?
Sweep scans your home folder and identifies build directories and game installations. Press and hold to confirm moving selected files to the Trash.

## Use cases
- Find build output from old projects.
- Monitor free space from the menu bar.

## Pros
- Never Touch protects selected folders.
- Recently Removed helps restore items still in the Trash.

## Cons
- Requires macOS 14 or later. Some backups remain invisible without Full Disk Access.
- APFS clones and snapshots can reduce the space reclaimed.

## Repo health
- **Data as of 2026-12-28:** Stars: **430** · Forks: **22** · Open issues/PRs: **6** · Last commit: [2026-12-25](https://github.com/Lunarion31/Sweep/commit/2298ad8aee76357edbcac40b00403c2e7f249962) · Latest release: [v1.3.2](https://github.com/Lunarion31/Sweep/releases/tag/v1.3.2) (2026-12-25) · Last push: 2026-12-25 · Archived: no · [GitHub](https://github.com/Lunarion31/Sweep)
- Assessment (2026-12-28): The recent release supports both Intel and Apple silicon Macs.

## Best practices
- **Scenario:** Games → **How to use:** Use Review before Trash to spot saves and Keep to exclude them.
- **Scenario:** Projects → **How to use:** Rebuild before emptying the Trash.

## Alternatives
- **DaisyDisk** — for visualizing space usage.
- **macOS Storage** — for a built-in overview.

## Verdict summary
- ✅ **Use:** You want to review large files in your home folder before removal.
- ❌ **Skip:** You need to clean every user account in one scan.
