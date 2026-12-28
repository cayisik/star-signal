# claude-exit — Scripts to archive Claude Code sessions and remove the installation

**Repo:** https://github.com/0xSero/claude-exit · **Language:** Shell · **License:** MIT

## What does it do?
Bash scripts archive local conversations and settings. They verify the backup before removal and provide a separate restore script.

## Use cases
- Move sessions to a new machine.
- Preview files targeted for removal.

## Pros
- Includes .claude.json outside the main settings directory.
- Supports optional GPG encryption.

## Cons
- Archives can contain credentials.
- Backup changes retention settings. Removal can also affect the desktop app.

## Repo health
- **Data as of 2026-12-28:** Stars: **445** · Forks: **38** · Open issues/PRs: **5** · Last commit: [2026-12-10](https://github.com/0xSero/claude-exit/commit/48e51211b2bf0f2de98e5ab570a97e9818bc3353) · Latest release: none · Last push: 2026-12-10 · Archived: no · [GitHub](https://github.com/0xSero/claude-exit)
- Assessment (2026-12-28): Recent commit with no packaged release. Review script scope.

## Best practices
- **Scenario:** Backup → **How to use:** Test an encrypted archive in a separate account and verify a sample session.
- **Scenario:** Removal → **How to use:** Stop if the preview includes shared configuration directories.

## Alternatives
- **restic** — scheduled backups.
- **Time Machine** — restoring a Mac to an earlier state.

## Verdict summary
- ✅ **Use:** You want to retain local history when uninstalling Claude.
- ❌ **Skip:** You only need to export one conversation.
