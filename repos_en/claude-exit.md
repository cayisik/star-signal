# claude-exit — Scripts to archive Claude Code sessions and remove the installation

**Repo:** https://github.com/0xSero/claude-exit · **Language:** Shell · **License:** MIT

## What does it do?
claude-exit is a set of three Bash scripts for backing up Claude Code conversations and settings and removing the program. The first creates an archive, the second deletes Claude files, and the third restores the backup. It also tries to delay the default 30-day deletion of local conversations. The current version has backup and preview bugs, so do not use it blindly.

The three-script order matters. `salvage.sh` first raises chat retention to 9,999 days, then archives files and compares counts. `purge.sh` stops processes and removes several installs and settings. `restore.sh` checks an archive and opens it in the home folder. This sounds safe, yet the first two steps do not cover the same data today; a folder missing from backup may later be deleted.

It is therefore safer to read this as a checklist than a ready solution. It usefully reminds you which files live outside `.claude` and why a separate copy matters before removal.

## Use cases
- Study moving Claude Code history to a new computer.
- Back up the settings file outside `.claude`.
- List files to be removed.
- Use it as an example for your own backup script.
- List files to keep before a work computer changes.
- Practice comparing backup and deletion scope in a script review.
- Learn where the thirty-day chat cleanup setting lives.

## Pros
- **It remembers a file outside the main folder:** `~/.claude.json` is covered.
- **An integrity check:** file count and checksum are compared.
- **An encryption option:** the archive can be protected with GPG.
- **Short and readable;** network use is only for copying you request, and the license is MIT.
- **The order is right:** removal asks for a verified archive or clear acceptance of risk. The implementation has gaps, but backing up first is a good example.
- **A remote copy is considered:** `-d` can send the archive over SSH, reminding you that a copy on one disk is not enough.
- **Skipped data is named:** caches, telemetry and service logs that can return are intentionally left out.
- **There is little to read:** three main scripts can reasonably be inspected before running deletion commands.

## Cons
- **The backup may be incomplete:** a waiting fix reports that hooks, tasks, jobs and some Claude Desktop sessions are omitted, while the removal script can delete those folders ([PR #4](https://github.com/0xSero/claude-exit/pull/4)).
- **The recommended preview does not work:** `purge.sh --dry-run` fails alone because the code still demands `--yes`. We confirmed this in the source.
- **It may close the wrong process:** the same PR says programs with "anthropic" in their command can be targeted.
- **The archive may hold secrets:** check permissions and encryption yourself.
- **Windows is not directly supported on main,** and macOS may need another tool. Maintenance stopped on December 10.
- **A checksum does not find missing files:** it proves an archive was not damaged. A folder never added still gives a perfect hash.
- **"Every trace" is not accurate:** an open item lists remaining apps and caches on macOS (#5).
- **It starts by changing a setting:** even backup edits retention in `settings.json`, so it is not read-only.
- **Restoring an old backup is risky:** files return to the home folder and may replace new settings; try another user first.

## Repo health
- **Data as of 2026-12-30:** Stars: **458** · Forks: **40** · Open issues/PRs: **5** · Last commit: [2026-12-10](https://github.com/0xSero/claude-exit/commit/48e51211b2bf0f2de98e5ab570a97e9818bc3353) · Latest release: none · Last push: 2026-12-10 · Archived: no · [GitHub](https://github.com/0xSero/claude-exit)
- Assessment (2026-12-30): **quiet and risky** — opened on December 10, 2026 and last changed the same day. The code and open PRs were reviewed; the deletion script was not run.

## Best practices
- **Scenario:** Backup → **How to use:** First copy all of `~/.claude`, `~/.claude.json` and Claude Desktop folders with a general backup tool.
- **Scenario:** Verification → **How to use:** Open the copy under another user and find an old session and custom settings.
- **Scenario:** Removal → **How to use:** Until PR #4 is merged, use Claude's own removal method instead of `purge.sh`.
- **Scenario:** Preparation → **How to use:** Close all Claude sessions and copy from a separate terminal. Counts may match while an open session file changes during copying.
- **Scenario:** Comparing scope → **How to use:** Put the folder list in `salvage.sh` beside deletions in `purge.sh`. Back up every path found only in the second list by hand.
- **Scenario:** Encrypted copy → **How to use:** Assume an archive may hold keys. Encrypt the disk, limit access to your account and keep its password elsewhere.
- **Scenario:** Real test → **How to use:** Open the archive in a separate place, search an old chat and find `~/.claude.json`. Do not count only the archive's existence as success.
- **Scenario:** Retention → **How to use:** If thirty-day deletion is your only concern, do not uninstall. Confirm the present setting in official docs and extend it yourself.
- **Scenario:** After removal → **How to use:** Keep the first backup for at least a month. Reduce copies only after several sessions truly continue in a new setup.

## Alternatives
- **Time Machine** — If you want a restorable backup of a whole Mac.
- **restic** — If you want regular, encrypted folder backups.
- **Manual copying** — If you will move only conversations and settings.
- **BorgBackup** — If you want encrypted, compressed folder backups with versions.
- **chezmoi** — If managing settings across computers is enough without chats.

## Verdict summary
- ✅ **Use:** If you will read the scripts, borrow only the backup idea and verify the result separately.
- ❌ **Skip:** If this is your only copy, you expect a safe preview, or would run deletion without checking it.
