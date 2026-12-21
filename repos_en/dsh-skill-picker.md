# dsh-skill-picker — Plugin that adds a ⚡ panel to the DSH input box to search installed skills

**Repo:** https://github.com/a735624258/dsh-skill-picker · **Language:** JavaScript · **License:** MIT

## What does it do?
Adds a ⚡ button next to the DSH Web/Desktop input box; clicking it lists installed skills along with their descriptions. The selected skill is inserted into the draft via the official `/skill-name` action; loading and execution are handled by DSH's own `agent/pre-step` mechanism. It discovers skills first via the official host API (`remote.skills.list`), falling back to scanning `<workspace>/.dsh/skills`, `.agents/skills`, `~/.dsh/skills`, and `~/.agents/skills`. It omits skills with `user-invocable: false` and follows symlinks.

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
- **Live (2026-12-03):** Stars: **46** · Forks: **7** · Open issues/PRs: **6** · Last push: 2026-10-27 · Latest release: **v0.5.29** (2026-10-27)
- Last commit: **October 27, 2026** · Stars: **43** · Open issues: **1** (0 issues + 1 PR) · Latest release: **v0.5.29 (October 27, 2026)**, 13 releases total
- Assessment: **active** — latest release 9 days ago and 12 issues closed; however, the open PR and solo maintenance pace are slow.

## Best practices
- **Scenario:** Installation → **How to use:** `dsh plugin --profile web add dsh-skill-picker@0.5.29`; restart `dsh web`, then press `Ctrl+F5` in the browser. Pin the version instead of using the bare name.
- **Scenario:** Skill layout → **How to use:** keep project skills under `<workspace>/.dsh/skills` and personal ones under `~/.dsh/skills`; use `.agents/skills` for a shared set.
- **Scenario:** Visibility → **How to use:** add `user-invocable: false` to internal skills you don't want shown in the panel; re-enable disabled ones from the "已关闭 N" section.
- **Scenario:** Mobile → **How to use:** install together with `dsh-pocket`; installing only one triggers "focus stealing on session switch" or "cursor not returning" issues.
- **Scenario:** ⚡ disappeared after update → **How to use:** run `dsh --profile web --dump-config` and check the logs for `skipping profile bundle`; inspect the peer range and build output.

## Alternatives
- **Official `/` completion** — enough if you have only a few skills and remember their names.
- **Typing `/skill-name` manually** — zero risk, zero setup.
- **DSH's official skills UI** — if you only need to view installed skills.
- **Trimming/organizing skills into folders** — solves the root cause of clutter.

## Verdict summary
- ✅ **Use if:** You install many skills, struggle to remember their names, and want shared pinning across mobile and desktop.
- ❌ **Skip if:** You upgrade DSH very frequently; you use a custom skill directory; you want to run with minimal dependencies.
