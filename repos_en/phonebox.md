# PhoneBox — turns an old Android phone into a desktop dashboard and touch control deck for your computer

**Repo:** https://github.com/ersinkoc/phonebox · **Language:** JavaScript · **License:** MIT

## What does it do?
PhoneBox has two parts: a small desktop agent running on your computer (Windows, Linux, macOS; .NET 10) and a full-screen Android app on your phone. The agent collects PC CPU/GPU/RAM, media, AI coding session, and Home Assistant data; the phone displays them across pages built with a browser-based visual editor (167 widgets, 36 templates) and acts as a touch shortcut, macro, and OBS controller. The phone only sends action IDs defined by the agent—commands stay on the computer. It connects over USB (`adb`) or paired Wi-Fi/Tailscale with no root, account, or cloud needed. An experimental iOS app and browser panel exist for non-Android users.

## Use cases
- **Turn a spare drawer Android phone/tablet into a Stream Deck–style touch control pad** (launch apps, key combos, macros, volume/mic/OBS control)
- **PC monitoring:** view CPU, GPU, RAM, disk, network, ping, and process graphs on your desk without wasting a second monitor
- **AI coding session dashboard:** session status, quota/limits, and rate estimates for Claude Code, Codex, OpenCode, Cursor, Pi, etc.; tap "Allow / Deny" from your phone on permitted sessions
- **Smart home:** Home Assistant dashboard/controls, MQTT, webhook notifications, and auto-switching pages based on PC events
- **Everyday utility:** clock, weather, calendar, Slack, radio, pomodoro, notes, checklists, and printer/NAS/Steam/Jellyfin widgets

## Pros
- **Rich, well-rounded scope:** 167 widgets + 36 templates, 25 UI languages; niche integrations like AI session approvals, Control Deck, Klipper/Bambu/TrueNAS
- **Strong security design:** agent listens only on `127.0.0.1:8765`; TLS certificate pinning and paired keys over Wi-Fi; phone sends only action IDs, never raw commands; zero telemetry or accounts
- **MIT-licensed, free, self-hosted:** no cloud dependency; reviewers cited in articles report quick setup and smooth widgets (Pocket-Lint, Ars Technica, MakeUseOf)
- **Easy installation:** release agents bundle .NET; setup script verifies SHA-256 and offers dependencies and autostart; `.deb`/`.rpm` for Linux, Scoop for Windows
- **Very active development:** near-daily commits, multiple releases per week, CI, tests, thorough docs, and a privacy policy
- **Multi-device / multi-PC:** multiple phones can connect with their own layouts, and one phone can switch between paired computers

## Cons
- **Solo-developer bus factor:** most of the 1,084 contributions are from ersinkoc; launched November 7, 2026 and hit 18.8K stars in 6 weeks, but maintenance rests on one person and rapid release velocity risks breakage
- **Unsigned Windows agent:** may trigger SmartScreen/antivirus warnings; quick install pipes remote scripts via `irm ... | iex` / `curl ... | bash` — the README advises reading the script first
- **Deep system access:** sends the `~/.claude/.credentials.json` OAuth token to Anthropic's usage endpoint for Claude Code quotas and reads session folders; USB debugging and Wi-Fi port 8766 widen the attack surface
- **Android required:** no official iOS app (experimental SwiftUI clone requires compiling with Xcode); browser panel is officially out of scope; no musl Linux (Alpine) releases; GPU/audio support on macOS is platform-limited
- **Stability risks:** a bug in 0.11.8 where live Wi-Fi streaming hung and leaked threads (1,740 threads / 724 MB) was reported and fixed; 0.11.8 also patches privately reported vulnerabilities — staying updated is essential
- **Unofficial distribution/impersonation:** the README warns of a fake site distributing a modified "PhoneBox" agent that installs a crypto miner; download strictly from GitHub Releases
- **Hardware risk:** community threads (Reddit) note battery swelling/overheating risks on old phones kept permanently plugged in; smooth performance isn't guaranteed on every old model

## Repo health
- **Live (2026-12-22):** Stars: **19,011** · Forks: **1,819** · Open issues/PRs: **12** · Last commit: **2026-12-22** · Latest release: **v0.12.0** (2026-12-21) · Last push: 2026-12-22 · Archived: no
- Assessment: **active** — last commit and push today (2026-12-22), latest release v0.12.0 came out yesterday (2026-12-21); rapid development continues, reaching ~19K stars in 6 weeks.

## Best practices
- **Pilot setup (USB):** Read `setup.sh`/`setup.ps1` before running → download from official releases → enable USB debugging → connect over USB first and verify the dashboard/settings at `http://127.0.0.1:8765`; enable Wi-Fi only after USB works.
- **Limit AI permission risk:** Keep phone-based Claude Code/Codex permission prompts restricted to your own network or Tailscale; disable Wi-Fi mode on untrusted public networks and keep the agent updated (0.11.8+ security fixes).
- **Start simple:** Begin with a single "Home" page and an "AI" page; test sensitive widgets (OBS, audio) one by one — check the platform matrix for macOS/Linux differences.
- **Backups:** Your entire layout lives in `%APPDATA%\PhoneBox\config.json` (or its equivalent in your user directory); back it up before building complex layouts.
- **Battery safety:** Use a device with a charge limit / 80% mode or a smart plug instead of keeping the phone at 100% continuously; unplug immediately at any sign of swelling.

## Alternatives
- **Elgato Stream Deck / macro pads** — if eyes-free tactile physical keys and rock-solid stability come first; PhoneBox software is free, hardware is not
- **Macro Deck / simple web panels** — if you want more than shortcuts via an adaptable widget ecosystem and Android/PC stats suffice
- **Fully Kiosk + Home Assistant dashboard** — if you only need a smart home/office kiosk (no PC telemetry or AI integration)
- **spacedesk / Deskflow** — if you want a true second monitor showing arbitrary apps or keyboard/mouse sharing
- **Homedroid** — if you want the reverse architecture turning the phone into a server (PhoneBox commands the PC)

## Verdict summary
- ✅ **Use:** You have a working spare Android phone/tablet and want PC stats + AI coding quotas/approvals + smart home controls on one touch desk panel; you're an individual or hobbyist looking for an MIT license, local-only data, and easy setup.
- ❌ **Skip:** You need physical-button hardware reliability or enterprise support/SLA; it will be used from a browser rather than iPhone/iPad; you don't want to run an unsigned agent on Windows or grant access to your `~/.claude` token; you target Alpine/musl Linux or don't want to carry "solo developer, very young project" risk.
