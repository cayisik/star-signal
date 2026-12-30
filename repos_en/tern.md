# tern — A persistent terminal workspace with built-in file viewers

**Repo:** https://github.com/stencil-hq/tern · **Language:** Rust · **License:** MIT

## What does it do?
Tern is a Rust application that keeps the terminal, file editor, Git view and agent chat in one window. Shells run in a background service, not the window, so work continues when you close it. You can attach to the same session from a desktop, phone or browser. It uses no Electron or bundled browser engine.

## Use cases
- Keep a long build running after the window closes.
- See code, Markdown, PDF and terminal side by side.
- Attach to a session on a remote server from a phone or browser.
- Read `git`, `docker` and `kubectl` output as tables.
- Build a layout from scripts with `tern split`, `run` and `capture`.

## Pros
- **Wide platform support:** macOS, Windows, Linux, iPhone, iPad, Android and browser.
- **Terminal compatible:** it supports kitty protocols and tmux control mode.
- **Suited to agents:** Claude Code, Codex, Copilot and ACP agents open in their own block.
- **Extensible:** there are Luau plugins and an SDK in four languages.
- **A signed update manifest** is used, and it is MIT licensed.

## Cons
- **Reboot is not magic:** folders and screen history return, but a running process does not survive the computer shutting down.
- **History may keep secrets:** saved screen output can contain keys or private paths.
- **Remote links use a relay:** traffic passes through Stencil's relay until a direct path is found.
- **Many features, much surface:** heavy and slow to learn if you only want a fast terminal.
- **The benchmark is the maker's:** it reports beating Ghostty in 6 of 8 streams, yet Ghostty used less total CPU in 6.
- **Building from source** needs a specific nightly Rust and externally downloaded test files.

## Repo health
- **Data as of 2026-12-30:** Stars: **3,579** · Forks: **426** · Open issues/PRs: **980** · Last commit: [2026-12-29](https://github.com/stencil-hq/tern/commit/8f0e950fffff73ac59633f6afd1ce60aa079b50b) · Latest release: [v1.0.7](https://github.com/stencil-hq/tern/releases/tag/v1.0.7) (2026-12-29) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/stencil-hq/tern)
- Assessment (2026-12-30): **very active** — opened on December 8, 2026, now at 1.0.7, with constant fixes. The documentation was reviewed; the app was not installed.

## Best practices
- **Scenario:** Persistence test → **How to use:** Start a counter, close and reopen the window and see it advance. Do not expect work to continue after a reboot.
- **Scenario:** Remote server → **How to use:** Try `tern remote setup` on a test machine first and check that the relay fits company rules.
- **Scenario:** Sharing an error → **How to use:** Remove keys, user names and private paths from `tern capture` output.
- **Scenario:** Moving from tmux → **How to use:** Use both for a week without giving up the old setup, and move frequent commands one by one.

## Alternatives
- **tmux** — If you want text sessions that run on any server.
- **WezTerm** — If you want a mature terminal configured in Lua.
- **cmux** — If a Mac terminal focused on agent sessions is enough.

## Verdict summary
- ✅ **Use:** If you want terminal, files and agents in one persistent workspace you can open from different devices.
- ❌ **Skip:** If you want a plain terminal, a tool that runs only over SSH, or a guarantee of no relay.
