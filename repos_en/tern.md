# tern — A persistent terminal workspace with built-in file viewers

**Repo:** https://github.com/stencil-hq/tern · **Language:** Rust · **License:** MIT

## What does it do?
Tern is a Rust application that keeps the terminal, file editor, Git view and agent chat in one window. Shells run in a background service, not the window, so work continues when you close it. You can attach to the same session from a desktop, phone or browser. It uses no Electron or bundled browser engine.

The window is only a view; shells live in a background service owned by your user. The same session can therefore open on desktop, phone and browser at once. It includes 13 built-in blocks, including a Git client, Jupyter, SQLite browser, kanban board, infinite canvas and screen sharing. Seventy-three "lenses" turn known command output into tables or trees, while raw text stays one click away.

Persistence is what separates Tern from an ordinary terminal. Window, phone and browser are views of the same work; even when all close, shells live as long as the service runs.

## Use cases
- Keep a long build running after the window closes.
- See code, Markdown, PDF and terminal side by side.
- Attach to a session on a remote server from a phone or browser.
- Read `git`, `docker` and `kubectl` output as tables.
- Build a layout from scripts with `tern split`, `run` and `capture`.
- Manage `TODO.md` beside the terminal as a kanban board.
- Preview data files, images and 3D models without opening another app.

## Pros
- **Wide platform support:** macOS, Windows, Linux, iPhone, iPad, Android and browser.
- **Terminal compatible:** it supports kitty protocols and tmux control mode.
- **Suited to agents:** Claude Code, Codex, Copilot and ACP agents open in their own block.
- **Extensible:** there are Luau plugins and an SDK in four languages.
- **A signed update manifest** is used, and it is MIT licensed.
- **There are five layouts:** Rail, Float, Tiles, Studio and Dock adapt the same work to different screens.
- **Existing looks can move over:** Ghostty and Alacritty colors import, and Powerlevel10k can become a native bar.
- **Plugins have a limited area:** Luau plugins run in a separate virtual machine and add blocks, commands and shortcuts.
- **The feature guide points to code:** `FEATURES.md` gives a source path for each claim, making checks easier.
- **You are not limited to its plugin language:** Rust, Python, Go and TypeScript libraries let a program show text in an ordinary terminal but native controls inside Tern.

## Cons
- **Reboot is not magic:** folders and screen history return, but a running process does not survive the computer shutting down.
- **History may keep secrets:** saved screen output can contain keys or private paths.
- **Remote links use a relay:** traffic passes through Stencil's relay until a direct path is found.
- **Many features, much surface:** heavy and slow to learn if you only want a fast terminal.
- **The benchmark is the maker's:** it reports beating Ghostty in 6 of 8 streams, yet Ghostty used less total CPU in 6.
- **Building from source** needs a specific nightly Rust and externally downloaded test files.
- **The editor warning can be wrong:** it may ask to save after you restore the original text (#2022).
- **Plugins still require trust:** isolation does not mean a command or displayed content cannot mislead you.
- **A phone is not a separate terminal:** mobile apps open sessions on your computer, so work stops if that computer is off.
- **The background service is another failure point:** a window may look fine while its service is old or stuck. Support reports should name both app and service versions.

## Repo health
- **Data as of 2026-12-30:** Stars: **3,579** · Forks: **426** · Open issues/PRs: **980** · Last commit: [2026-12-29](https://github.com/stencil-hq/tern/commit/8f0e950fffff73ac59633f6afd1ce60aa079b50b) · Latest release: [v1.0.7](https://github.com/stencil-hq/tern/releases/tag/v1.0.7) (2026-12-29) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/stencil-hq/tern)
- Assessment (2026-12-30): **very active** — opened on December 8, 2026, now at 1.0.7, with constant fixes. The documentation was reviewed; the app was not installed.

## Best practices
- **Scenario:** Persistence test → **How to use:** Start a counter, close and reopen the window and see it advance. Do not expect work to continue after a reboot.
- **Scenario:** Remote server → **How to use:** Try `tern remote setup` on a test machine first and check that the relay fits company rules.
- **Scenario:** Sharing an error → **How to use:** Remove keys, user names and private paths from `tern capture` output.
- **Scenario:** Moving from tmux → **How to use:** Use both for a week without giving up the old setup, and move frequent commands one by one.
- **Scenario:** Setup → **How to use:** Use only shells and split panes on the first day, then add editor, agent and data blocks one at a time and watch memory.
- **Scenario:** Automation → **How to use:** Build a small layout with `tern split` and `tern run`, then check whether running the script again opens duplicates.
- **Scenario:** Update → **How to use:** Start long work and check shell identity and a counter afterward; do not use a critical server for the first test.
- **Scenario:** Security → **How to use:** Check which user runs the service before opening remote access. Avoid administrator accounts and do not keep session history longer than needed.
- **Scenario:** Team use → **How to use:** Keep a shared command layout in a script but leave personal plugins and keys out of the repo; test with an empty account for a new member.

## Alternatives
- **tmux** — If you want text sessions that run on any server.
- **WezTerm** — If you want a mature terminal configured in Lua.
- **cmux** — If a Mac terminal focused on agent sessions is enough.
- **Zellij** — If panes and plugins inside a terminal are enough and you do not want a graphical app.
- **Ghostty** — If a fast, simple desktop terminal matters more than an editor and chat.

## Verdict summary
- ✅ **Use:** If you want terminal, files and agents in one persistent workspace you can open from different devices.
- ❌ **Skip:** If you want a plain terminal, a tool that runs only over SSH, or a guarantee of no relay.
