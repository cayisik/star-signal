# dsh-skill-picker — Plugin that adds a ⚡ panel to the DSH input box to search installed skills

**Repo:** https://github.com/a735624258/dsh-skill-picker · **Language:** JavaScript · **License:** MIT

## What does it do?
Adds a ⚡ button next to the DSH Web/Desktop input box; clicking it lists installed skills along with their descriptions. The selected skill is inserted into the draft via the official `/skill-name` action; loading and execution are handled by DSH's own `agent/pre-step` mechanism. It discovers skills first via the official host API (`remote.skills.list`), falling back to scanning `<workspace>/.dsh/skills`, `.agents/skills`, `~/.dsh/skills`, and `~/.agents/skills`. It omits skills with `user-invocable: false` and follows symlinks.

**Setup.** See [package.json](https://github.com/a735624258/dsh-skill-picker/blob/8568c0d7311d2c3e35ef964cd7cafaffe25084ed/package.json) for the declared environment. Version constraint — `node >=22`. The dependency list includes `pinyin-pro`. Package scripts include `build` and `test`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 42 files in the [inspected Git tree](https://github.com/a735624258/dsh-skill-picker/tree/8568c0d7311d2c3e35ef964cd7cafaffe25084ed), 9 sit at the root. Leading directories by file count include `src/` (15), `test/` (12) and `docs/` (2). The most frequent extensions under `src/` account for 14 `.js` and 1 `.jsx` files. 12 source files match test naming patterns, including [test/shortcut.test.mjs](https://github.com/a735624258/dsh-skill-picker/blob/8568c0d7311d2c3e35ef964cd7cafaffe25084ed/test/shortcut.test.mjs) and [test/skill-ops.test.mjs](https://github.com/a735624258/dsh-skill-picker/blob/8568c0d7311d2c3e35ef964cd7cafaffe25084ed/test/skill-ops.test.mjs). This counts files, not test cases or coverage.

## Use cases
- Selecting skills without remembering their names when 50+ skills are installed.
- Searching in Chinese, pinyin (`jiyi`, `ji yi`, `jy`), or English.
- Pinning frequently used skills and bringing recently used ones to the top.
- Selecting skills in a mobile browser without a keyboard.
- Disabling unused skills; re-enabling them from backup.
- Separating project and personal skill sets in a team workspace.

## Pros
- **Preserves the official mechanism:** works alongside `/` completion; leaves skill loading to DSH and does not touch agent code.
- **Trilingual search:** pinyin, Chinese, and English via `pinyin-pro`; searches both name and description.
- **Consistent state:** pins and recents stay the same across Web, Desktop, and mobile; keyboard navigation with `↑↓` / `Enter` / `Esc`.
- **Security safeguards:** management routes require the `x-dsh-skill-picker: 1` header, the client sends only the skill name, paths must stay one level deep inside a known root; "delete" actually moves to `$DSH_HOME/skill-backups/`.
- **Tests and i18n:** 88 tests, 13 releases, `locale/en.json` + `locale/zh.json`; MIT.
- **Fault tolerance:** scan fallback if the host API is missing, silent skip if the slot is absent; the panel does not crash as a whole.

## Cons
- **Fragile integration:** overrides the official `/` source at runtime; breaks when DSH's internal API or DOM changes. Issues #9 and #11 were opened during the 0.1.7 transition.
- **Install/packaging issues:** history of path-resolution errors in Electron `app.asar` and shared `node_modules` layouts (#7, #8, #14).
- **No custom directories:** `customSkillDirs` is not supported; skills stored in non-standard locations won't show up in the panel.
- **Setup friction:** installing from source requires `npm run build` (the client bundle expects `__ModuleLoader__`); link mode alone is not enough.
- **Broad peer range:** `^0.1.0-rc.6 || >=0.2.0-rc.1 <1.0.0-0` is intentional; the compatibility table says up to 0.2.0-rc.2, and 1.0+ needs re-verification.
- **Single main developer:** two of the 3 contributor records belong to the same account; an open PR (Russian translation) has been waiting since October 13; no TUI support, web/desktop only.

## Repo health
- **Data as of 2026-12-22:** Stars: **46** · Forks: **7** · Open issues/PRs: **11** · Last commit: **2026-12-14** · Latest release: **v0.5.30** (2026-12-06) · Last push: 2026-12-14 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-14, latest release v0.5.30 (2026-12-06); open issues/PRs rose from 6 to 11 but weekly maintenance continues.

**Development history.** The [30 commits examined on the default branch](https://github.com/a735624258/dsh-skill-picker/commits/8568c0d7311d2c3e35ef964cd7cafaffe25084ed/) span 9 distinct dates from 2026-10-01 through 2026-12-26. Of these, 4 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-26 · 8568c0d](https://github.com/a735624258/dsh-skill-picker/commit/8568c0d7311d2c3e35ef964cd7cafaffe25084ed) — 19 additions and 13 deletions across 2 files. Files touched — `README.ru.md` and `README.md`.

- [2026-12-26 · 2f6a760](https://github.com/a735624258/dsh-skill-picker/commit/2f6a76062912d460f7f8feae8592a8a6f48c587c) — 1809 additions and 582 deletions across 19 files. The largest line changes were in `lib/client.js` and `package-lock.json`.

## Best practices
- **Scenario:** Installation → **How to use:** `dsh plugin --profile web add dsh-skill-picker@0.5.29`; restart `dsh web`, then press `Ctrl+F5` in the browser. Pin the version instead of using the bare name.
- **Scenario:** Skill layout → **How to use:** keep project skills under `<workspace>/.dsh/skills` and personal ones under `~/.dsh/skills`; use `.agents/skills` for a shared set.
- **Scenario:** Visibility → **How to use:** add `user-invocable: false` to internal skills you don't want shown in the panel; re-enable disabled ones from the "已关闭 N" section.
- **Scenario:** Mobile → **How to use:** install together with `dsh-pocket`; installing only one triggers "focus stealing on session switch" or "cursor not returning" issues.
- **Scenario:** ⚡ disappeared after update → **How to use:** run `dsh --profile web --dump-config` and check the logs for `skipping profile bundle`; inspect the peer range and build output.

**Worked example.** Give project and user skills with identical names distinct descriptions. Inspect the inserted path and compare results before and after restart to identify stale entries.

Related source — [docs/extensions.md](https://github.com/a735624258/dsh-skill-picker/blob/8568c0d7311d2c3e35ef964cd7cafaffe25084ed/docs/extensions.md).

## Alternatives
- **Official `/` completion** — enough if you have only a few skills and remember their names.
- **Typing `/skill-name` manually** — zero risk, zero setup.
- **DSH's official skills UI** — if you only need to view installed skills.
- **Trimming/organizing skills into folders** — solves the root cause of clutter.

## Verdict summary
- ✅ **Use if:** You install many skills, struggle to remember their names, and want shared pinning across mobile and desktop.
- ❌ **Skip if:** You upgrade DSH very frequently; you use a custom skill directory; you want to run with minimal dependencies.
