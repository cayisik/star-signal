# rscode — a native, Electron-free rewrite of Visual Studio Code in Rust

**Repo:** https://github.com/rokartur/rscode · **Language:** Rust · **License:** Apache-2.0

## What does it do?
RSCode rewrites VS Code 1.151.0's UI, editor, and services from scratch in Rust + GPUI instead of Electron, while extensions run unmodified in a VS Code extension host running on Bun. It imports your settings, keybindings, and extensions from VS Code (macOS, Linux, Windows), with Open VSX as the default extension marketplace. Telemetry, Microsoft services, AI features, and remote/tunnel support have been intentionally stripped out; the README's own benchmarks claim faster startup and much lower memory usage.

## Use cases
- If you're frustrated with Electron/VS Code's memory footprint and startup overhead, yet don't want to leave VS Code's layout and shortcuts behind
- If you need VS Code extensions (especially ones that don't use webviews) without AI or Microsoft services
- Organizations looking for a telemetry-free, open-source editor (Apache-2.0, built on VS Code's MIT code)
- Users wanting to test a lightweight editor on older or lower-spec laptops
- Enthusiasts looking to study or contribute to Rust/GPUI-based editor development

## Pros
- Compatible with VS Code settings, shortcuts, and extension ecosystem: includes "import from VS Code" and Open VSX support
- Native GPUI + Bun host: no Electron; according to the README, 419 of 442 parts are 1:1 with upstream and 659/683 tasks are complete
- No telemetry or data sent to Microsoft; attractive for enterprise privacy
- Moving fast: 14.3K+ stars in 26 days, near-daily releases, auto-update on macOS/Windows, plus Homebrew/Scoop/APT/DNF/Nix packages
- Single-command install (`curl -fsSL https://rscode.app/install | python3 -I -`) with SHA-256 verification
- One HN commenter reported their webview-free custom extension "ran on Ubuntu with almost no changes"

## Cons
- **Solo developer, 26-day-old project:** Built by Artur Rok largely with AI agents (the README cites ~$11,251, 159,058 calls, and 2,349 sessions). The dominant concern on HN is sustainability and whether it can keep pace with VS Code's monthly releases; the author struggled/lagged in answering questions in the thread
- **Intentional omissions:** No AI features, remote/tunnels, or devcontainer/SSH remote development—so it doesn't cover the "heavy lifting" when compared against VS Code/Zed
- **Webview gaps:** 9 open webview gaps remain (such as DBCode rendering, file picker, CSP frame-ancestors blocks)—extensions that rely on webviews may break
- **Fresh release bugs:** Startup crashes on macOS were reported in the latest release v1.151.0.5 (#1444, #1445); shipping 4+ releases a week carries high regression risk
- **Open backlog:** 395 open issues/PRs; Linux webviews require X11, Linux lacks a built-in updater, and Windows CI is currently manual/paused
- **Fake site warning:** `rscode.dev` and `rscode.org` are unrelated to the project; download only from GitHub Releases or rscode.app
- Faster than VS Code and Zed only in self-reported measurements (README/benchmarks); no independent third-party benchmarks exist yet

## Repo health
- **Data as of 2026-12-22:** Stars: **14,600** · Forks: **898** · Open issues/PRs: **407** · Last commit: **2026-12-21** · Latest release: **v1.151.0.5** (2026-12-21) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and latest release v1.151.0.5 (2026-12-21) keep daily commit pace going; in the 27-day-old project, 14,600 stars and 407 open issues/PRs also bring single-maintainer risk.

## Best practices
- **First trial (isolated):** `brew install --cask rscode` (or `scoop install extras/rscode`) → import your existing VS Code settings → run it for a week on your own repo alongside your completion/Cursor/Claude extensions. Test your extensions' webviews one by one and log whatever breaks.
- **Prefer stability:** Don't grab the bleeding-edge release; wait a few days and download the previous tagged release (e.g., v1.151.0.4), by which time crash reports from the day before have usually surfaced.
- **Aim for lightness:** Stick to host-side extensions without webviews (git, language servers, terminal); use a separate agent in the terminal for AI assistance—RSCode has no AI features.
- **Enterprise/installation:** On Linux/macOS/Windows, prefer package managers like Homebrew/Scoop/APT/DNF over `curl … | python3 -I -`; download strictly from GitHub Releases or rscode.app and verify SHA-256 checksums.
- **Contributions/longevity:** If you rely on a critical extension or need a fix, check `port/ledger.md` to see which components are covered and open a PR; PR volume is high and upstream parity is tracked via the ledger.

## Alternatives
- **VS Code / VSCodium** — if full compatibility and enterprise remote development (devcontainer, SSH, tunnel) are mandatory; VSCodium is pure open source, though with the same Electron overhead
- **Zed** — if you want a mature, Rust-based, team-backed, sustainable (VC-funded) lightweight editor; lacks the VS Code extension ecosystem
- **Cursor / Windsurf** — if you want an AI coding experience inside the editor (RSCode has no AI, and those are closed source)
- **Neovim / Helix** — if you want terminal-based, minimal-memory total control; steeper learning curve

## Verdict summary
- ✅ **Use if:** You want to try the VS Code layout and extensions in a low-memory, telemetry-free, open-source editor; you're open to an experimental, isolated dev environment that doesn't rely on AI or remote development; you're planning early evaluation and don't mind regressions in recent releases.
- ❌ **Skip if:** It would be your production or sole critical dev environment; devcontainers/SSH remote, AI integration, or rock-solid extension compatibility are mandatory; you need long-term sustainability and guaranteed maintenance (solo author + 26-day-old project); you need a fully supported, battle-tested Windows build.
