# ftop — Single floating "glass panel" system monitor for Apple Silicon Macs

**Repo:** https://github.com/Nongfsq/ftop · **Language:** Swift · **License:** MIT

## What does it do?
A native system monitor for Apple Silicon Macs: a single glass panel you can place anywhere on your desktop and drag from any edge to resize. It shows per-core usage/frequency, memory (used, compressed, swap, pressure), network speed, GPU (utilization, frequency, VRAM, watts; temperature on hover), total power, thermals, and top resource-consuming apps. It aims to replace the `btop`/`top` tab you keep open in a terminal: answering "who is eating what at a glance while a local model runs or an agent compiles?"

## Use cases
- Resource tracking while running local LLMs / long builds / agents (especially GPU wattage + thermals)
- Single metric in the menu bar (CPU/memory/GPU/download/upload/power) + click to toggle the panel
- Instant "Which app is eating CPU?" glance; helper processes are grouped under their parent app
- Fitting between windows: automatic layout at any size (shrinks down to menu bar width)
- Always-on lightweight monitor: ~0% CPU when hidden
- Configuration: `~/.config/ftop/config.json5` (commented JSON) + two-way sync with the settings panel

## Pros
- "Works at any size" is genuinely solved: drag an edge and the layout adapts automatically; larger windows show more detail rather than scaling up text
- Genuinely low overhead: under 0.8% of a single CPU core and under 30MB RAM at small/medium panel sizes; 0.0–0.1% when hidden/occluded
- Readability design: badge + color language, nearly text-free; animations smoothly track measurements (no jitter)
- Honesty principle: values the hardware doesn't expose show as "unavailable" rather than "0"; `ftop doctor` explains why any reading is missing
- Signs of mature engineering: started from btop and rewritten from scratch; `scripts/check.sh` gate (format + zero-warning build + tests); Developer ID signed + Apple notarized since 0.2.6; updates require the same signing identity
- Distribution channels: GitHub releases, MacPorts (`sudo port install ftop`), build from source

## Cons
- Apple Silicon + macOS 15+ only; Intel Macs cannot run it
- Per-core frequency and temperatures come from private macOS APIs (IOReport, HID sensor services) — could break on macOS updates; hence ineligible for the Mac App Store
- No history charts, no disk panel (by design): a "what's happening right now" tool, not "what happened earlier"
- Young project: created Oct 6, 2026 (≈9 days old), v0.x, single developer; external PRs are not accepted (closed development, issues only)
- System processes require `sudo ftop grant`: sets a helper inside the app as setuid root (source is open and small, though worth knowing before granting)
- UI is English + Chinese only; auto-update is enabled by default (can be turned off)

## Repo health
- **Live (2026-12-03):** Stars: **456** · Forks: **29** · Open issues/PRs: **0** · Last push: 2026-11-14 · Latest release: **v0.2.11** (2026-11-11)
- Last commit: Oct 14, 2026 (yesterday) · Stars: ~276 · Forks: ~14 · Open issues: 0 · Open PRs: 0
- Latest release: v0.2.6 (Oct 14, 2026; signed + notarized) · 42 commits · Created Oct 6, 2026 (≈9 days old, 8 releases in 9 days)
- Assessment: **very active but very young** (fast iteration + clear docs; risk of single developer and closed development model)

## Best practices
- **Scenario:** Monitoring while running local models/agents → **How to use:** Pin the panel to a corner (top edge → pin); watch wattage + hover temperature on the GPU row for thermal throttling; hide with `ftop toggle` when done (near-zero cost when hidden)
- **Scenario:** Menu bar minimalism → **How to use:** Pick a single reading under More → Menu Bar (e.g., power); the number keeps updating while the panel is closed, and clicking opens the panel
- **Scenario:** Full process list → **How to use:** Unlock system processes (WindowServer, etc.) with `sudo ftop grant`; read `Sources/ftop-helper/main.swift` first — it takes no arguments, reads no env vars, writes no files, and only prints the process table; then verify with `ftop doctor`
- **Scenario:** Corporate/strict environment → **How to use:** Set More → Updates to "Never check" (ftop makes zero network calls) or "Tell me" for prompted updates; install manually via the notarized release zip
- **Scenario:** Configuration management → **How to use:** Track settings in dotfiles via `~/.config/ftop/config.json5` (commented JSON); the settings panel and file stay in two-way sync

## Alternatives
- **Activity Monitor (built-in)** — free and comprehensive; sufficient if you don't need a floating panel or aesthetics
- **btop / htop (terminal)** — cross-platform, history graphs and deeper detail; if you prefer staying in the terminal
- **mactop (Go)** — Apple Silicon terminal monitor; extra metrics like ANE/SoC power, though terminal-only and has reports of high CPU usage
- **Stats (exelban/stats, open source)** — menu-bar-focused with far more metrics/plugins; if you want a menu bar solution and don't need a floating panel
- **iStat Menus (commercial)** — broadest feature set including sensors/fans/disks; if you want a paid, all-in-one suite

## Verdict summary
- ✅ **Use:** You have an Apple Silicon Mac and want an on-desktop "who's eating what" view during local model runs/builds; lightweight footprint and aesthetics matter; you want a menu bar + panel combo; you are an early adopter
- ❌ **Skip:** You are on an Intel Mac or below macOS 15; you need history charts or a disk panel (omitted by design); you don't want to grant setuid helper permissions via `sudo` (process list stays limited); you don't want closed development (no external PRs) and single-developer risk; Mac App Store installation is required
