# dsh-spotlight — ⌘K command palette for DSH Web: slash commands, sessions, visible actions, and plugin settings in one list

**Repo:** https://github.com/0xsline/dsh-spotlight · **Language:** TypeScript · **License:** MIT

## What does it do?
Opens a search palette in DSH Web with ⌘K (Ctrl+K on Windows/Linux), indexing slash commands, recent sessions, actionable elements currently visible on the page (buttons, menus, tabs), and installed plugin settings in a single list. It does not execute selections itself—it delegates to the native element it finds; it maintains no second command registry and only adds the `/spotlight` command to the native menu. The palette is fed by the host's `sessions`, `remote.commands`, `pluginInventory`, and `commandUi` services; if one category errors, only that category is dropped.

In DSH, commands, sessions, settings, and plugin inventory live on separate surfaces; Spotlight brings them together into one box accessible from the keyboard. It doesn't replace built-in search, but layers on top of scattered entry points.

**Setup.** See [package.json](https://github.com/0xsline/dsh-spotlight/blob/b3565e8629d9a393d764681e96f4c41100cc12fa/package.json) for the declared environment. Version constraint — `node ^22.19.0 || >=24.0.0`. Package scripts include `build`, `test` and `typecheck`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 58 files in the [inspected Git tree](https://github.com/0xsline/dsh-spotlight/tree/b3565e8629d9a393d764681e96f4c41100cc12fa), 17 sit at the root. Leading directories by file count include `.agents/` (14), `src/` (11) and `tests/` (10). The most frequent extensions under `.agents/` account for 7 `.md` and 7 `.yaml` files. 8 source files match test naming patterns, including [tests/dom.ts](https://github.com/0xsline/dsh-spotlight/blob/b3565e8629d9a393d764681e96f4c41100cc12fa/tests/dom.ts) and [tests/harness.ts](https://github.com/0xsline/dsh-spotlight/blob/b3565e8629d9a393d764681e96f4c41100cc12fa/tests/harness.ts). This counts files, not test cases or coverage.

## Use cases
- Switching between many open sessions without using the mouse.
- Searching commands like `/compact` and `/clear` by name.
- Quickly accessing plugin settings and "Settings / Plugins / New chat" actions.
- Remapping the shortcut to match your own habits.

## Pros
- Single shortcut, single list; full keyboard control with arrow keys, Enter, and Escape.
- Uses native commands and DOM elements instead of maintaining its own command registry.
- Deterministic fuzzy search; commands, sessions, actions, and plugin settings are grouped separately.
- Cleans up listeners, styles, and DOM nodes on uninstall; no persistent server-side state.
- Includes Vitest tests (`discovery`, `mount`, `search`, `client`) and `typecheck`/`build` scripts.

## Cons
- **Stagnant:** last commit **August 24, 2026**, ~2.5 months with no activity; no GitHub releases at all, npm version is 0.0.2.
- Six open PRs have piled up: keyboard highlight, IME Enter behavior, Ctrl-N/P navigation, dark mode, direct shortcuts, and DSH 0.1.5 command contract. None merged.
- Issue #14 states this directly: no visual highlight on keyboard selection (`aria-selected` is not set).
- Relies on DOM selectors and service contracts; when the DSH Web UI changes, the palette may silently show incomplete results.
- `peerDependencies` lists only `cordis` and `schemastery`; no DSH version range is declared, so an incompatible host degrades behavior instead of failing with a clear error.
- Installing from Git builds locally via `prepare`; if scripts are disabled, you're stuck on npm version 0.0.2.

## Repo health
- **Data as of 2026-12-22:** Stars: **23** · Forks: **7** · Open issues/PRs: **8** · Last commit: **2026-08-24** · Latest release: **none** · Last push: 2026-08-24 · Archived: no
- Assessment (2026-12-22): **stagnant** — Last commit and push 2026-08-24, no GitHub release; 8 open issues/PRs accumulated.

**Development history.** The [19 commits examined on the default branch](https://github.com/0xsline/dsh-spotlight/commits/b3565e8629d9a393d764681e96f4c41100cc12fa/) span 5 distinct dates from 2026-08-11 through 2026-08-24. Of these, 0 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-08-24 · b3565e8](https://github.com/0xsline/dsh-spotlight/commit/b3565e8629d9a393d764681e96f4c41100cc12fa) — 30 additions and 1 deletions across 4 files. The largest line changes were in `tests/package.spec.ts` and `README.md`.

- [2026-08-24 · 471dee2](https://github.com/0xsline/dsh-spotlight/commit/471dee2c528bc7203669f3e540d38181b657abe4) — 19 additions and 14 deletions across 3 files. The largest line changes were in `pnpm-lock.yaml` and `package.json`.

- [2026-08-14 · dd7ef5e](https://github.com/0xsline/dsh-spotlight/commit/dd7ef5ed160aa1a624559de16eafd4ea9406d7ed) — 28 additions and 16 deletions across 3 files. The largest line changes were in `README.md` and `README.zh.md`.

## Best practices
- **Scenario:** Quick install → **How to use:** install the npm release with `dsh plugin --profile web add "@0xsline/dsh-spotlight"` to avoid the `prepare` build; then start `dsh --profile web`.
- **Scenario:** Shortcut conflict → **How to use:** open the palette, click the **Shortcut** control in the footer, and record the new combination; click **Reset** to revert.
- **Scenario:** Using with current DSH → **How to use:** try `/spotlight` and `⌘K` first; if command registration is broken, apply the change from PR #13 locally and test.
- **Scenario:** After a UI update → **How to use:** if results are missing, update the selectors in `src/spotlight/discovery.ts` for the current DOM and pin the version.

**Worked example.** Give a session and a command the same prefix. Distinguish result types using the keyboard. Escape should restore prior focus and preserve the draft. Check availability in the host before diagnosing a missing action.

Related source — [docs/dsh-plugin-contracts.md](https://github.com/0xsline/dsh-spotlight/blob/b3565e8629d9a393d764681e96f4c41100cc12fa/docs/dsh-plugin-contracts.md).

## Alternatives
- **DSH's built-in slash menu and session list** — if running commands and switching sessions is enough.
- **Browser bookmarks / shortcuts** — to jump back to a specific DSH screen with a single keystroke.
- **Raycast or Alfred (macOS)** — if you want a single shared palette across apps outside DSH too.

## Verdict summary
- ✅ **Use if:** You work keyboard-first, open many sessions, and are willing to pin your DSH version and accept minor breakages.
- ❌ **Skip if:** You're looking for "install and forget" stability on the current DSH 0.2.x line; visible keyboard selection highlighting is essential for you.
