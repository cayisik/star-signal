# DeskDive — a ~10–14 MB Rust desktop agent engine giving any model low-latency screen capture, mouse/keyboard control and a clickable HUD

**Repo:** https://github.com/lymvista/DeskDive · **Language:** Rust · **License:** MIT OR Apache-2.0

## What does it do?
DeskDive is a single-binary local desktop control tool for Linux (X11 + Wayland), macOS and Windows: it captures the screen at low latency, injects mouse/keyboard input, and excludes its own overlay (HUD) from screenshot frames. It is model-agnostic; it works with DeepSeek, Gemini Live, Ollama or any OpenAI/Anthropic-compatible endpoint. It offers three interfaces: a standalone TUI/CLI (`deskdive ui`, 19 commands), a 6-tool stdio MCP server for coding agents (`desktop_observe`, `desktop_act`, ...), and local ACP bridges. Its safety backbone: physical mouse/keyboard input pauses the session immediately, and risky actions are confirmed only by a local desktop HUD `Confirm` click; MCP clients cannot approve or bypass it.

## Use cases
- Adding visual desktop control to coding agents (Claude Code, Codex, OpenCode, Cursor, Antigravity, GitHub Copilot): read the screen, click, type, drag
- Running voice- or text-driven "do this on the computer" sessions; running fully offline with local Ollama + Whisper + `direct`/`os` mode
- Building automation flows in apps without a GUI or with weak accessibility (browser, drawing app, form filling)
- Experimenting with live screen models (Gemini Live / Qwen Omni) or a live screen+input agent with your own API key
- CI/verification tooling: checking capture, input and permission readiness in machine-readable form via `deskdive doctor --json`
- Studying a desktop automation safety design: confirmation gate, physical takeover, HUD exclusion, per-release SHA-256 verification

## Pros
- **Light and fast:** no Electron/CUDA; a single binary of 13.8 MiB on Linux, 10.2 MiB on macOS, 11.4 MiB on Windows; README reports 5.74 ms 1080p capture, 10.74 ms Stop ack, 5.57–10.63 ms p50 takeover release
- **Model- and provider-agnostic:** 5 swappable roles (Speech/Brain/Decide/Motor/Verify), from local Ollama to cloud APIs; any OpenAI-compatible endpoint works
- **Serious safety design:** physical input triggers immediate `Paused`, double Escape / HUD `Stop` triggers `Terminated`; risky actions stop at a local `Confirm` gate; MCP cannot confirm remotely; the HUD is excluded from screenshots
- **Real cross-platform testing:** measured verification across 4 desktop environments (Linux X11, Wayland, macOS Apple Silicon, Windows 10/11), 2,000+ Linux tests, platform-specific automated suites and real-hardware notes
- **Easy integration:** `deskdive connect <agent>` registers the MCP without changing existing providers or environment variables; an agent setup skill is available via `npx skills add lymvista/DeskDive`
- **Transparent project governance:** SECURITY.md, GOVERNANCE.md, ACCESSIBILITY.md, CODE_OF_CONDUCT.md, written principles and a code-signing policy (SignPath); no telemetry/cookies, data goes only to the endpoint you choose

## Cons
- **Very young and single-maintainer:** opened on 15 December 2026, went from 0.1 to 0.4.2 in 8 days; main contributor `lymvista` (54 commits), other contributions small. Governance says "large features are queued," so outside PRs can be delayed
- **Fast architecture churn:** main branch `Cargo.toml` says 0.5.0 and `docs/benchmarks.md` reports 0.5.0 numbers (21 MiB binary ceiling, etc.), while the published release is still v0.4.2. Even upgrading 0.3→0.4 needs a separate guide in Discussions — expect API/setting breakage
- **Platform details add friction:** Windows binaries are not yet Authenticode-signed (SmartScreen needs "Run anyway"); on macOS you must clear quarantine and grant Screen Recording + Accessibility manually; Linux builds target GLIBC 2.39 (Ubuntu 24.04+)
- **Limited Wayland:** on KWin the HUD shows but confirmation is `confirmation_available: false`; on GNOME the HUD is not visible; Hyprland doesn't work in headless Docker; where physical input origin can't be verified the gate is fail-closed (`Unavailable`), so some tasks can't run on Wayland
- **Wide security surface:** screen capture + input injection + managing multiple provider keys; a misconfigured model or malicious MCP client could be dangerous. The local `Confirm` gate is strong but doesn't remove all risk; corporate environments need policy approval
- **Heavy docs and repo:** long README, 8 languages, benchmark tables, four interfaces (TUI/CLI/MCP/ACP); high entry bar for a small need. Python helpers in `engine/dexter` and `engine/vlx` also add dependencies and a separate test surface
- **Quality claims are self-measured:** benchmarks come from the project team's own hardware; no independent third-party verification yet. The "OpenAI Skydive alternative" comparison is also written as of 20 December 2026

## Repo health
- **Data as of 2026-12-23:** Stars: **5,637** · Forks: **639** · Open issues/PRs: **58** (32 issues + 26 PRs) · Last commit: **2026-12-23** · Latest release: **v0.4.2** (2026-12-21; main is preparing 0.5.0) · Last push: 2026-12-23 · Archived: no
- Assessment (2026-12-23): **active** — an 8-day-old repo that took multiple commits 2026-12-23; five releases shipped between 16–21 December and contribution flow is lively. Still, the single maintainer and fast architecture churn keep early-stage stability risk alive.

## Best practices
- **Scenario:** First setup with an agent → **How to use:** Have the agent read `skills/deskdive/SKILL.md`, or manually: download the platform archive + `SHA256SUMS` from the release, verify the hash, extract; run `deskdive doctor --json` and `deskdive self-check`; on macOS clear quarantine and grant Screen Recording + Accessibility.
- **Scenario:** Connecting a coding agent → **How to use:** Run `deskdive connect claude-code` (or `codex`, `opencode`, `cursor`, `antigravity`, `github-copilot`); verify it didn't modify existing provider settings; tell the agent to start with `desktop_observe` only and request actions one at a time.
- **Scenario:** Local/offline confidential work → **How to use:** Use Ollama + local Whisper + `direct`/`os` roles with `deskdive run --text-only` or `deskdive ui`; no data leaves except `doctor`/`self-check`/`bench`; never store plaintext API keys in config (use environment variables or `~/.config/deskdive/env`).
- **Scenario:** Risky actions and emergency stop → **How to use:** For delete/clear-style actions, wait for the `Reviewing` gate to ask for an on-screen `Confirm`; assume an MCP client cannot approve; teach the team that moving the mouse or pressing a key triggers immediate `Paused`, and double Escape/HUD Stop triggers `Terminated`.
- **Scenario:** Wayland / multi-monitor → **How to use:** On KDE Plasma run `deskdive register` once; for tasks needing a confirmation card, wait for `confirmation_available` and if it's missing try `--session x11` (XWayland) or an X11 session; on Windows treat simultaneous mixed-DPI multi-monitor as scoped to v0.4.x.
- **Scenario:** Upgrading versions → **How to use:** Pin the version and read the v1/v0.3 migration notes in `docs/configuration.md` + the 0.4.0 guide in Discussions before upgrading; for binary size/measurement claims, check the version table in `docs/benchmarks.md` and don't mix v0.4.2 with 0.5.0.

## Alternatives
- **OpenAI Skydive** — if you want an official, managed product that works only with OpenAI models and don't want to solve setup/permissions yourself; paid and no Linux, but signed with a consumer UI
- **Claude Computer Use / OpenAI Computer Use API** — if your cloud model is already from your provider and you don't want an extra layer/daemon; no local HUD, model independence or confirmation gate
- **Claude in Chrome / browser-use / Playwright MCP** — if the need is only browser automation; runs inside the browser, no desktop-wide screen/input control
- **xdotool / ydotool / pyautogui / nut.js** — if you want a one-off script or building block for your own agent pipeline; no safety gate, MCP server or HUD
- **UI-TARS / OSWorld-based agent frameworks** — for research/benchmark-oriented environments; they want a heavier research stack instead of DeskDive's light single-binary + TUI approach
- **Wait for v0.5.0+** — if stability matters for production use; watch the release cadence and issue-closing speed for a few more weeks before deciding

## Verdict summary
- ✅ **Use:** If you want a low-latency desktop agent on Linux/macOS/Windows with your own model (local or cloud); if adding safe, confirmation-gated screen/input access to a coding agent, working under an open license and a light single binary matters to you. Provided you can keep up with a fast-moving early release.
- ❌ **Skip:** If you expect a stable 1.x API, multi-maintainer support or an enterprise SLA; if you need full HUD + confirmation cards on Wayland or signed Windows binaries (not yet); if browser automation alone is enough; or if you don't want to give screen + input control to an unsigned/young background service on a critical machine.
