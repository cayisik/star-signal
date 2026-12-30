# Sweep — Mac storage monitoring with review before removal

**Repo:** https://github.com/Lunarion31/Sweep · **Language:** Swift · **License:** GPL-3.0

## What does it do?
Sweep is a free app that finds files using disk space and helps clean them safely. It recognizes caches, old build folders, large or duplicate files and game installs. It moves choices to the Trash rather than deleting them directly. It was made first for Mac, with separate Windows and Linux versions.

## Use cases
- Find leftover `node_modules` and build folders in old projects.
- Review large or duplicate files.
- Remove a game through its own launcher.
- Watch free space from the menu bar.

## Pros
- **A way back:** restore trashed files from Recently Removed.
- **Measured selection:** only files considered safe are ticked at first; backups and local models are left to you.
- **A protection list:** exclude important folders.
- **Three systems:** Mac, Windows and Linux packages exist; the code is GPL-3.0.

## Cons
- **No Apple notarization:** a Mac warns at first launch. The Windows version is also unsigned.
- **Space is not freed until the Trash is emptied;** easy recovery ends after that.
- **Displayed savings are not exact:** APFS clones and snapshots can reduce real gains.
- **Some areas stay hidden without Full Disk Access;** remember how broad that permission is.
- **The Ask an AI feature may use an outside provider;** review content before sending file names.

## Repo health
- **Data as of 2026-12-30:** Stars: **432** · Forks: **22** · Open issues/PRs: **6** · Last commit: [2026-12-25](https://github.com/Lunarion31/Sweep/commit/2298ad8aee76357edbcac40b00403c2e7f249962) · Latest release: [v1.3.2](https://github.com/Lunarion31/Sweep/releases/tag/v1.3.2) (2026-12-25) · Last push: 2026-12-25 · Archived: no · [GitHub](https://github.com/Lunarion31/Sweep)
- Assessment (2026-12-30): **active** — opened on December 13, 2026, with 1.3.2 released. Main last changed on December 25. The documentation was reviewed; no disk was scanned.

## Best practices
- **Scenario:** First cleanup → **How to use:** Select only "Safe" caches, work normally for a day, then empty the Trash.
- **Scenario:** Project folder → **How to use:** Before removal, check for uncommitted Git work and that the setup command runs.
- **Scenario:** Games → **How to use:** Do not delete the folder; back up saves, then uninstall through the launcher.

## Alternatives
- **DaisyDisk** — If you want a mature visual view of space on a Mac.
- **DiskShelf** — If simple disk inspection on a Mac is enough.
- **macOS Storage** — If you want basic cleanup without another app.

## Verdict summary
- ✅ **Use:** If you want to review development and game files one by one and clean them through the Trash.
- ❌ **Skip:** If you need a signed company tool, one pass across all users, or deletion without questions.
