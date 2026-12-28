# DSH-better-sidebar — Plugin that turns DSH's right sidebar into a full workbench for files, git, terminals, and side chats

**Repo:** https://github.com/omdsh-dev/DSH-better-sidebar · **Language:** TypeScript · **License:** MIT

## What does it do?
Extends DSH's right sidebar with a file tree, an editable code editor, a git panel, a task monitor, side chat, and a tabbed terminal in a bottom panel. It also exposes a `ctx.betterSidebar` service where other plugins can register their own tabs and file viewers. In other words, it provides both a ready-to-use workspace for users and a sidebar platform for plugin authors. Both the host and browser halves ship in a single npm package.

## Use cases
- **Reading and editing code:** lazy-loaded file tree, rows colored by git status, global search, CodeMirror editing, and Markdown + Mermaid preview.
- **Git workflow:** Source Control groups (Merge / Staged / Changes), commit message generation, branch and sync status, plus a read-only commit graph in a separate tab (branch/tag badges, commit details).
- **Side chat (beta):** threads that inherit context from the parent session, run independently with a visible and undoable queue, and promote to a full session in one click.
- **Task monitoring:** subagent topology (workflow graph or tree) and background jobs with exit code, live output, and force termination.
- **Bottom workbench:** drag-to-split panes, multiple terminal tabs, and per-session persistent layouts; terminal processes are backed by the host's `ctx.webTerminals` service—the plugin does not bundle its own PTY.
- **Plugin development:** Adding tabs or file viewers to your own DSH plugin via `registerTab` / `registerFileViewer`.

## Pros
- Broad scope: 6 built-in tabs and 4 viewers written against the **same** version of the public API, so third-party plugins have full capability parity.
- Documented version compatibility: 14 DSH packages are pinned to the `^0.2.2-rc.1` baseline and `dsh.plugin.json` specifies `engines.dsh: >=0.2.2-rc.1`; the README includes a compatibility table mapping DSH 0.1.6 through 0.2.2 to the exact plugin version to install.
- Strong engineering discipline: `ci.yml` + `release.yml`, `make check`, a real mount smoke test (`make mount`), Windows CI, and a bilingual CHANGELOG.
- Active ecosystem: the README lists 36 plugins (28 tabs, 4 viewers, 4 enhancements); the GitHub topic shows 30+.
- Explicit security posture: routes sit behind a Host-header trust boundary, `fs.write` is atomic, git is invoked only via CLI, and HTML previews run in sandboxed iframes with an opaque origin.

## Cons
- **Fragile version matrix.** Because a 0.x caret cannot cross minor versions, each DSH line requires a separate build: users on 0.2.1-rc.1–rc.5 (currently npm `latest`) must pin `0.28.2`, while `v0.29.0` was never published to npm. Since the marketplace installer picks `latest` without checking the host version, 15 open issues report "plugin does not support the DSH version in use" / "install failed", and #1122 asks to relax the peer range.
- **No filesystem boundary.** The README explicitly states that since v0.23.0, `fs` routes do not enforce workspace scoping; any path accessible to the host user can be read or written. On sensitive machines, this means running the plugin with full file access.
- **Installation friction.** There are 18 peer dependencies, including third-party `@huanlin/dsh-plugin-better-locale ^0.1.0` and `react ^18.2.0`. If mixed `@deepseek-ai/dsh-*` copies exist in the profile, the host crashes on startup with `DesktopHostFatalError`, requiring `check-profile-host-tree.mjs` for diagnosis.
- **Growing review backlog.** There are 155 open issues and 74 open PRs, with the oldest open PR dating back to August 17, 2026 (the repo was created on August 7). Despite 100+ contributors, 966 commits rest on a single maintainer (Menghuan1918).
- **Resource overhead.** The README claims "~325KB core at startup", which cannot be verified from the repo. Documented runtime behavior includes a per-session `changes.ops` poller when files are open, a separate poller for the git lens, `fs.watch` on every expanded directory (64 handles per connection, 150 ms debounce), and per-session localStorage state.
- **Intentional omissions:** no git push/pull/fetch, the tree watches only expanded directories, Markdown preview renders the saved file on disk, the bottom panel is hidden below 768px, and table/PDF/Office previews depend on the host version.

## Repo health
- **Data as of 2026-12-22:** Stars: **5,549** · Forks: **578** · Open issues/PRs: **155** · Last commit: **2026-12-20** · Latest release: **v0.35.1** (2026-12-13) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 20 December, last push 22 December 2026 (2026-12-22); latest release v0.35.1 (13 December) moved past v0.33.0 from 3 December, stars rose from 5,412 to 5,549 and open issues/PRs dropped from 246 to 155.

## Best practices
- **Scenario:** You are on DSH 0.2.1-rc.5 (npm `latest`) → **How to use:** Do not pass `@latest`; pin with `dsh plugin --profile web add dsh-better-sidebar@0.28.2`. When upgrading to 0.2.2-rc.1, upgrade to `@0.30.1` and hard-refresh the browser with Cmd/Ctrl+Shift+R.
- **Scenario:** `Ignored build scripts` or "release newer than 24 hours" error on install → **How to use:** Run `pnpm approve-builds` inside the profile directory (`~/.dsh/profiles/web`); if the release is under 24 hours old, wait or re-run the command.
- **Scenario:** Duplicate sidebars on the page or host crashes on startup → **How to use:** Remove any stale `- insert: ... better-sidebar ...` line in `~/.dsh/profiles/web/cordis.patch.yml`; for a mixed host tree, run the plugin's `scripts/check-profile-host-tree.mjs` script and apply the suggested repair command.
- **Scenario:** Adding a tab from your own plugin → **How to use:** Trigger type augmentation with `import type {} from 'dsh-better-sidebar'`, declare `export const inject = ['betterSidebar']`, and return `ctx.effect(() => ctx.betterSidebar.registerTab({ id: 'my-plugin:db', title: 'Database', component: … }))`. The service exists **only on the browser side**; the host side uses `/sidebar/api/*` routes.
- **Scenario:** Running on a sensitive machine → **How to use:** Treat `fs` routes as unscoped (use a separate OS user or container), keep the HTML sandbox enabled, and disable it only for trusted content.

## Alternatives
- **DSH's built-in right panel** (file preview, terminal, browser) — If read-only inspection is enough, with zero version-pinning hassle.
- **dsh-file-review-tab / dsh-sidebar-qa / dsh-sidenote** — Lighter plugins focused on a single job such as diff review, select-and-ask, or note-taking.
- **VS Code / Cursor + DSH terminal** — When you already have an editor and git GUI.
- **git + ripgrep + tmux** — Zero plugin overhead if you only need search and history without a panel.

## Verdict summary
- ✅ **Use it if:** You spend most of your day in DSH and want files + git + terminal + side chat in one panel; you can pin your host version; you want to add tabs to your own plugin.
- ❌ **Skip it if:** You plan to install with `@latest` on the DSH 0.2.1 line; you would run it without filesystem boundaries on a multi-user or sensitive machine; you only check a file once a month and don't want this much surface area.
