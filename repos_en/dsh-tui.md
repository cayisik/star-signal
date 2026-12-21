# dsh-TUI — Full-featured TUI for running DSH sessions in the terminal

**Repo:** https://github.com/ccch1mneyyy/dsh-TUI · **Language:** TypeScript · **License:** MIT

## What does it do?
A React/Ink-based interface that runs DeepSeek Harness (DSH) sessions in the terminal instead of a browser. Uses the same session store, tools, and permissions, while adding mouse selection, image previews, Mermaid/LaTeX rendering, a timeline, session manager, and a live context bar. Since v0.15.0 it is no longer just a plugin attached to a profile, but an application with its own entry point; it loads DSH core in-process as a first-party backend and claims to leave no patches behind when uninstalled. As of v0.20.1 (November 14, 2026), it aligns with the DSH `0.2.2-rc.3` validation line; because its peer range covers rc.1–rc.3 together, users staying on earlier lines can still install it.

## Use cases
- **SSH / remote server:** Running DSH sessions with a full UI on machines where you can't open a browser.
- **Long sessions:** Keeping hours-long work in a single terminal with virtualized scrolling, timeline, side panel, and session manager.
- **Multi-backend:** Switching between DSH, Claude Code (Claude Agent SDK 0.3.287), and Codex (`codex app-server`, base 0.160.1) within the same UI via `/kernel`.
- **History migration:** Importing Claude Code, Codex, OMP, zcode, and Grok Build conversations into the DSH session store via `dsh-tui migrate`.
- **Automation:** Headless execution without launching the TUI via `dst -p "task"`, `dst run --json`, `dst session list --json`.
- **Windows:** Installing without Node/DSH via the per-user offline `dsh-tui-setup-win-x64.exe`.

## Pros
- **Terminal-native experience:** `Ctrl+B` side panel, mouse select/copy, Kitty/Sixel images, Mermaid diagrams, Unicode LaTeX, OSC 777/9 desktop notifications, `/resume` session manager, and `#L12-14` line-range completion.
- **Performance-oriented architecture:** Event-driven projection, virtualization, and `O(visible window)` rendering; animations pause when idle. TPS, cache hit rate, and session cost are shown live.
- **Mature engineering:** 40 releases, 74 contributors, CI (Node 24 + pnpm 11), `doctor` and `safe --rescue` recovery mode, Windows installer and standalone archives, and comprehensive bilingual documentation (`docs/*.md` + `.en.md`).
- **Migration and automation:** Reads source stores read-only and performs idempotent imports with deterministic UUIDs; the `dst` CLI outputs JSON.
- **Expanded notification scope:** Since v0.20.0, desktop notifications fire not only on task completion, but also for pending tool permission approvals, questions waiting for you, and plan reviews; configurable via `/settings` → `taskNotifications` (`always` / `unfocused` / `off`).
- **Single-command alignment:** `/update` now sequentially aligns the TUI, global `dsh` engine, and global launcher under the same plan; the engine version is capped at the highest version in the target TUI's peer range and verified with `dsh --version`.
- **Plugin `@` providers (experimental):** With v0.20.1, plugins can inject entries into the input box's `@` completion via `ctx.tuiMentions.register`, with a 300 ms per-query budget and an abort signal.
- **Flexible permission model:** Has no sandbox of its own; inherits the DSH profile's filesystem, shell, and approval policies. Persistent permission choices are stored in `~/.dsh-tui/permission.json`.
- **MIT license** and broad community (344 forks, GitHub Trending #7).

## Cons
- **Fragile version compatibility (though fast to catch up):** `package.json` pins peer versions individually. During the move to the DSH `0.2.2` line, the same wall was hit three times: v0.19.0 added rc.1, v0.20.0 added rc.2, and v0.20.1 added rc.3 — yet anyone upgrading to DSH `0.3.x` will still hit an "incompatible, skip" error. At a fast rc cadence, you must upgrade the TUI alongside DSH.
- **Install friction:** Requires Node `^22.19 || >=24`; pnpm ≥11 blocks install scripts (`ERR_PNPM_IGNORED_BUILDS`); installing from a git URL is unsupported; global launcher alignment is a separate maintenance concern. Windows installer is ~308 MB.
- **Security defaults:** The README explicitly warns that the Windows profile defaults to `danger-full-access` with approval set to `never`, meaning tools have unrestricted access. Also, `/plugin install` writes grants to `~/.dsh-tui/extension-grants.json`; the README describes these as "behavioral constraints rather than a security boundary."
- **Telemetry / reporting:** DSH profiles inherit the official default; API requests carry plugin IDs and incremental session logs to the configured `baseURL` (including third-party gateways); OpenTelemetry only uploads a log prefix after explicit feedback.
- **Open issue backlog:** 52 open issues + ~106 open PRs (158 total). Current known bugs: #2041 Backspace/Delete/Ctrl+W silently stop working after Tab moves focus away on the start screen; #2032 clicking notifications does nothing in the VS Code integrated terminal; #2026 JediTerm inline short-frame rendering wipes scrollback history from the top-left; #1992 hot-reloading a plugin makes the session appear "closed" and locks the input box.
- **Roadmap churn:** #2005 plans to deprecate the LiangShen (`liangshen`) preset in 0.21 and remove it in 0.22; workflows built on that preset need migration prep.
- **Release pipeline:** #2021 reports that npm publishing uses a long-lived token and needs to move to Trusted Publishing — worth watching for supply-chain hygiene.
- **Single-author heavy:** Top contributor is the founder with 960 commits; the fast release cadence and terminal compatibility matrix (tmux, ConPTY, sixel, extended keys) increase maintenance burden.

## Repo health
- **Live (2026-12-03):** Stars: **8,631** · Forks: **403** · Open issues/PRs: **167** · Last push: 2026-12-03 · Latest release: **v0.20.2** (2026-11-19)
- Last commit: **November 17, 2026** (`2d6c9a1`) · Stars: **7,846** · Open issues: **52** (158 including PRs) · Latest release: **v0.20.1** (November 14, 2026, 40 releases)
- Assessment: **very active** — 74 contributors, daily commits, a release every 2–3 days; the risk isn't community activity but the release pipeline: keeping up with the DSH rc cadence and the issue/PR backlog.

## Best practices
- **Scenario:** Initial setup → **How to use:** `npm install -g @deepseek-ai/dsh @deepseek-harness-tui/dsh-tui`; then check the environment with `dsh-tui doctor` and launch `dsh-tui` (or `dst`). If it fails to start, run `dsh-tui safe`, and if needed set up a clean recovery profile with `dsh-tui safe --rescue`.
- **Scenario:** DSH upgrade → **How to use:** Since v0.19.0, `/update` aligns the TUI + `dsh` engine + global launcher together; try that first. If you hit an "incompatible" error, upgrade directly with `npm install -g @deepseek-harness-tui/dsh-tui@latest`, then verify with `dsh --version` and `dsh-tui doctor`. By design, `/update` never downgrades any layer; if you need to downgrade DSH, do it manually.
- **Scenario:** History migration and automation → **How to use:** First inspect counts with `dsh-tui migrate`, preview with `dsh-tui migrate codex --dry-run`, then run `dsh-tui migrate claude-code` (source store is read-only; re-imports are idempotent). In CI, use `dst -p "run tests"` or `dst run --json`; the TUI is not loaded and official DSH headless services run instead.
- **Scenario:** Windows / untrusted repo → **How to use:** After running the exe installer, switch the profile off the `danger-full-access` + `never` defaults; pick a narrower preset with `/permission` and use Plan mode via `Shift+Tab`.
- **Scenario:** tmux / SSH → **How to use:** Set `set -g allow-passthrough on` (for OSC notifications) and `set -g focus-events on` (for focus reporting); use `DSH_TUI_FORCE_EXTENDED_KEYS=1` for terminals outside the allowlist, or `DSH_TUI_DISABLE_EXTENDED_KEYS=1` on conflicts.

## Alternatives
- **DSH's built-in web UI (`dsh web`)** — if you want visual diffs, panel layouts, and browser convenience without carrying the TUI's terminal compatibility burden.
- **Claude Code / Codex CLI** — if you only work with a single provider, dsh-TUI's backend abstraction and profile layer add unnecessary complexity.
- **tmux + `dsh --profile dsh-tui`** — if you only want session persistence and remote-connection resilience, fewer moving parts suffice.
- **OpenCode / Aider** — mature terminal coding agents if you don't want to be tied to DSH.

## Verdict summary
- ✅ **Use:** If you have an SSH/terminal-heavy workflow, run long sessions, switch between DSH + Claude + Codex and can pin versions, or want to run on Windows without installing Node.
- ❌ **Skip:** If you plan to move to the DSH `0.3.x` line (peer pins still stop at 0.2.x); don't want to deal with terminal compatibility; would open an untrusted repo with default `danger-full-access` permissions; or rely on the LiangShen preset long term.
