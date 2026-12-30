# claude-exit — Scripts to archive Claude Code sessions and remove the installation

**Repo:** https://github.com/0xSero/claude-exit · **Language:** Shell · **License:** MIT

## What does it do?
claude-exit is a set of three Bash scripts for backing up Claude Code conversations and settings and removing the program. The first creates an archive, the second deletes Claude files, and the third restores the backup. It also tries to delay the default 30-day deletion of local conversations. The current version has backup and preview bugs, so do not use it blindly.

## Use cases
- Study moving Claude Code history to a new computer.
- Back up the settings file outside `.claude`.
- List files to be removed.
- Use it as an example for your own backup script.

## Pros
- **It remembers a file outside the main folder:** `~/.claude.json` is covered.
- **An integrity check:** file count and checksum are compared.
- **An encryption option:** the archive can be protected with GPG.
- **Short and readable;** network use is only for copying you request, and the license is MIT.

## Cons
- **The backup may be incomplete:** a waiting fix reports that hooks, tasks, jobs and some Claude Desktop sessions are omitted, while the removal script can delete those folders ([PR #4](https://github.com/0xSero/claude-exit/pull/4)).
- **The recommended preview does not work:** `purge.sh --dry-run` fails alone because the code still demands `--yes`. We confirmed this in the source.
- **It may close the wrong process:** the same PR says programs with "anthropic" in their command can be targeted.
- **The archive may hold secrets:** check permissions and encryption yourself.
- **Windows is not directly supported on main,** and macOS may need another tool. Maintenance stopped on December 10.

## Repo health
- **Data as of 2026-12-30:** Stars: **458** · Forks: **40** · Open issues/PRs: **5** · Last commit: [2026-12-10](https://github.com/0xSero/claude-exit/commit/48e51211b2bf0f2de98e5ab570a97e9818bc3353) · Latest release: none · Last push: 2026-12-10 · Archived: no · [GitHub](https://github.com/0xSero/claude-exit)
- Assessment (2026-12-30): **quiet and risky** — opened on December 10, 2026 and last changed the same day. The code and open PRs were reviewed; the deletion script was not run.

## Best practices
- **Scenario:** Backup → **How to use:** First copy all of `~/.claude`, `~/.claude.json` and Claude Desktop folders with a general backup tool.
- **Scenario:** Verification → **How to use:** Open the copy under another user and find an old session and custom settings.
- **Scenario:** Removal → **How to use:** Until PR #4 is merged, use Claude's own removal method instead of `purge.sh`.

## Alternatives
- **Time Machine** — If you want a restorable backup of a whole Mac.
- **restic** — If you want regular, encrypted folder backups.
- **Manual copying** — If you will move only conversations and settings.

## Verdict summary
- ✅ **Use:** If you will read the scripts, borrow only the backup idea and verify the result separately.
- ❌ **Skip:** If this is your only copy, you expect a safe preview, or would run deletion without checking it.
