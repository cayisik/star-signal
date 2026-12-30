# dsh-file-mentions — plugin that turns bare file paths in DSH responses into clickable links; not `@` mentions

**Repo:** https://github.com/a903067276-rgb/dsh-file-mentions · **Language:** JavaScript · **License:** MIT

## What does it do?
Turns backticked paths in agent responses (`~/plan.md`, absolute, relative to the session directory, or containing Chinese characters) into clickable links: clicking opens a file in its default app or a folder in Finder. A folder icon next to the path triggers "Reveal in Finder"; a "📎 mentioned files" chip list at the bottom of the response collects files mentioned in that turn. Non-existent paths are silently ignored; `~/` expansion, relative resolution, and absolute path formats across all three platforms are supported.

One naming confusion needs clearing up: **`@file` mentions are not what this plugin does.** `@` completion in the composer is built into DSH 0.2 (`dsh-file-reference` + `ui-reference`), and in-message markdown links also open in the official renderer. This plugin fills the gap left by both: making bare backticked paths untouched by the official renderer clickable, without interfering with paths already inside `<a>` tags.

**Setup.** See [package.json](https://github.com/a903067276-rgb/dsh-file-mentions/blob/42adaa70e5afcb94607338ba9c590f12fa28ade7/package.json) for the declared environment. Version constraint — `dsh >=0.0.1` and `node >=22.19`. Package scripts include `test`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 21 files in the [inspected Git tree](https://github.com/a903067276-rgb/dsh-file-mentions/tree/42adaa70e5afcb94607338ba9c590f12fa28ade7), 7 sit at the root. Leading directories by file count include `test/` (4), `assets/` (3) and `docs/` (2). The most frequent extensions under `test/` account for 4 `.js` files. 4 source files match test naming patterns, including [test/extract.test.js](https://github.com/a903067276-rgb/dsh-file-mentions/blob/42adaa70e5afcb94607338ba9c590f12fa28ade7/test/extract.test.js) and [test/security.test.js](https://github.com/a903067276-rgb/dsh-file-mentions/blob/42adaa70e5afcb94607338ba9c590f12fa28ade7/test/security.test.js). This counts files, not test cases or coverage.

## Use cases
- Opening paths the agent claims to have edited in a single click.
- Jumping back to files produced during a turn via the chip list after a multi-file refactor.
- Revealing `~/Desktop` and `~/Downloads` files in Finder.
- Allowlisting and opening a project on an external drive or network volume (`/Volumes/USB`).

## Pros
- Clean separation of responsibilities with built-in features: skips links inside `<a>` tags and defers to the official "deliverables" list when populated.
- Host side uses three same-origin-protected routes (`/api/file-mentions/check|open|config`) and `execFile`; no shell injection.
- Allowlist lives in the official settings service; saving requires no restart, and system disks and symlink escapes are rejected.
- Incremental scanning (v1.0.13) only inspects new DOM nodes; skips running regex altogether if no path-like characters are present.
- Thoroughly tested with Chinese paths on macOS; includes `node --test` tests and 16 releases.

## Cons
- **DOM-dependent:** because the official render entry is already occupied, click interception happens at the document level and icons are injected via MutationObserver, risking race conditions with React renders.
- Serious historical bugs: a bug where `TreeWalker.nextNode()` fails to return on large `.md` files and freezes the page (#11, August 30) and a `replaceChild` race that makes the composer disappear (#9, August 26) are still logged as open.
- Reportedly misses valid paths in the "mentioned files" list on Windows (#4); Linux and Windows are untested.
- External drive allowlist is managed manually; each new root path must be entered line by line under Settings → Plugins → file-mentions.
- Installation is via GitHub tag and `pnpm`; no npm package, and requires restarting `dsh web` each time.
- Version compatibility is "best effort"; partially overlaps with the official deliverable list introduced in 0.1.5.

## Repo health
- **Data as of 2026-12-22:** Stars: **17** · Forks: **8** · Open issues/PRs: **3** · Last commit: **2026-11-10** · Latest release: **v1.2.4** (2026-11-10) · Last push: 2026-11-10 · Archived: no
- Assessment (2026-12-22): **maintained** — last commit and v1.2.4 release stayed on 10 November 2026 (2026-11-10), no new commit/release since and 3 open issues/PRs remain.

**Development history.** The [30 commits examined on the default branch](https://github.com/a903067276-rgb/dsh-file-mentions/commits/42adaa70e5afcb94607338ba9c590f12fa28ade7/) span 13 distinct dates from 2026-08-31 through 2026-11-10. Of these, 1 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-11-10 · 42adaa7](https://github.com/a903067276-rgb/dsh-file-mentions/commit/42adaa70e5afcb94607338ba9c590f12fa28ade7) — 14 additions and 8 deletions across 3 files. The largest line changes were in `README.md` and `README.zh-CN.md`.

- [2026-11-10 · d75db95](https://github.com/a903067276-rgb/dsh-file-mentions/commit/d75db9517eb28130b03ceebc818a15c084d3afc7) — 243 additions and 44 deletions across 2 files. Files touched — `lib/client.js` and `test/extract.test.js`.

## Best practices
- **Scenario:** Installation → **How to use:** Run `dsh plugin --profile web add "github:a903067276-rgb/dsh-file-mentions#v1.2.3"` and restart `dsh web`; do not manually add `cordis.patch.yml`, as it causes a duplicate registration error.
- **Scenario:** Files outside Home → **How to use:** Add root directories line by line to the allowlist under Settings → Plugins → file-mentions; takes effect immediately upon saving.
- **Scenario:** Conflict with official links → **How to use:** Use `[name](path#L24)` format for important files; the official side panel opens and the plugin stays out of the way.
- **Scenario:** Large logs/CHANGELOGs → **How to use:** Test on the latest version first; if a freeze occurs, temporarily disable the plugin and check #11.

**Worked example.** Display a Turkish path with spaces in prose and code. Check trailing punctuation and root selection when two projects contain the same filename.

Related source — [docs/architecture.md](https://github.com/a903067276-rgb/dsh-file-mentions/blob/42adaa70e5afcb94607338ba9c590f12fa28ade7/docs/architecture.md).

## Alternatives
- **DSH's official `@` file reference + markdown links** — if picking files from the composer and opening them in the side panel is sufficient.
- **`cmd+click` in your editor** — if the file is already open in your editor, there's no need to open it from chat.
- **`open` / `xdg-open` in the terminal** — if you only open files occasionally and it's not worth installing a plugin.

## Verdict summary
- ✅ **Use:** You frequently open file paths from agent responses on macOS and want to click bare paths not covered by official links.
- ❌ **Skip:** You only want `@` completion (that's already built-in); or you frequently work with large text files and don't trust DOM-based plugins.
