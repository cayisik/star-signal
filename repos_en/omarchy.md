# Omarchy — visually driven, agent-friendly Linux distribution based on Arch + Hyprland + Quickshell

**Repo:** https://github.com/omacom/omarchy · **Language:** Shell + QML (+ Python/JS/Lua) · **License:** MIT

## What does it do?
DHH's "omakase" Linux distribution: based on Arch, built on Hyprland tiling windows and a single Quickshell-based desktop shell (bar, menu, notifications, lock screen), ready to be productive right after installation. It ships with a curated set ranging from Neovim to Chromium, Obsidian to LibreOffice, and its own apps Hype/Monologue; it features themes, 50 languages and 5 input methods, full-disk or free-space ISO installation, default LUKS encryption, snapshots/rollbacks, and four update channels. Version 4.5 added **floating workspace + dock** (a traditional desktop mode) and **native installation on Apple Silicon Macs** (pre-release); its agent panel manages 20+ coding agents from one place.

## Use cases
- As a Linux daily driver: development, writing, office work, media, and gaming.
- Breathing new life into an old Intel Mac (wipes macOS) or running a second OS alongside macOS on Apple Silicon.
- Learning Hyprland/Wayland and tiling while starting with a ready-made, cohesive setup.
- Theme- and aesthetic-focused desktop; 50 languages and CJK/Korean input methods.
- Agent-era workflow: panel, usage meters, and default agent for Claude Code/Codex/DSH/OpenCode, etc.
- Trying it in a VM (Parallels/VirtualBox/VMware); deckarchy on Steam Deck; community port to NixOS.

## Pros
- **Cohesive, attractive desktop:** a single Quickshell process; bar, menu, OSD, and lock screen share the same theme; every widget responds to left/right/middle click and scroll. The docked floating mode in 4.5 offers a smooth transition for users coming from macOS/Windows.
- **Fast, secure installation:** ISO install to full disk or free space, default LUKS, BitLocker disable warning, unattended install, and automatic Wi-Fi/T2 fixes for Intel Macs.
- **Update discipline:** stable/RC/edge/dev channels, migrations, kernel selection, fwupd firmware, snapshot rollbacks; the stable mirror lags by one month.
- **Security defaults:** LUKS, UFW firewall (including Docker), SSH disabled, minimal AUR, signed ISO/packages; "passwordless sudo" is time-limited and visible.
- **Agent-friendly:** installation of 20+ agents, default agent, usage/limit panel, theme sync, `omarchy agent prompt`, and an app-generation skill.
- **Active, large community:** 7,600 commits, 446 contributors, 72 releases; 4.5 saw 740 PRs/180 contributors in 12 weeks. MIT, manual in the repo, 50 languages.
- **Broad software suite:** Neovim, tmux, browsers, office apps, TUI/GUI tools, Steam/RetroArch/Lutris, Windows VM, PDF form filling.

## Cons
- **Apple Silicon install is pre-release:** all releases of the native Mac installer are GitHub pre-releases; there is no stable Mac catalog, and the default is the **rc** channel. macOS 15+, admin password, backup, and disk partitioning changes are required; the macOS container is shrunk and the boot policy changes. **M4 and newer are not supported** (M1/M2/M3 + MacBook Neo; M3 Ultra Mac Studio is also unsupported). The first-boot password is the encryption key; **there is no recovery key**.
- **Hardware matrix:** even Intel Macs have known issues (black screen, T2 power dropouts, Broadcom Wi-Fi/Bluetooth conflicts, external displays); unlisted cards/kernels can cause trouble.
- **Disabling Secure Boot/TPM:** required for installation, which means giving up platform integrity protection. LUKS and the firewall partially offset this.
- **Broad permissions for agents:** agent launchers run in "continue without asking" mode by default; if passwordless sudo is enabled, root actions can be executed on the user's behalf. The README explicitly flags this as a risk—be careful with production or financial tasks.
- **Omakase and Arch:** few choices, Hyprland/Wayland learning curve, rolling updates and migrations; running `pacman -Syu` directly is blocked. X11 apps and certain hardware/game exceptions can cause issues.
- **Massive backlog:** 2,527 open issues, 3,558 open PRs; support is centered on Discord. Getting an issue addressed can take time; issue quality is mixed (hardware requests, regressions).
- **Single-project/vision dependency:** reliant on DHH and the core team; no commercial support/SLA. Cloudflare/CDN and its own mirror are operational dependencies.
- **Repo size and contribution cost:** ~1.25 GB heavy repo; contributing to source requires Quickshell/QML/Arch knowledge.

## Repo health
- **Live (2026-12-03):** Stars: **48,025** · Forks: **6,428** · Open issues/PRs: **7,506** · Last push: 2026-12-03 · Latest release: **v4.5.0** (2026-11-05)
- Last commit: **November 5, 2026** · Stars: **46,274** · Forks: 5,874 · Open issues: **2,527** · Open PRs: **3,558** (merged: 1,966)
- Latest release: **v4.5.0 (November 5, 2026)**, 72 releases total · 7,600 commits · 446 contributors · ~1.25 GB repo · Created June 1, 2025
- Assessment: **Very active and mature** — release/test/CI discipline is in place; however, the issue+PR load far exceeds maintenance capacity and the Mac side is still pre-release.

## Best practices
- **Scenario:** Trying on an Apple Silicon Mac → **How to use:** First check your model against `scripts/supported-models.json` in the `omarchy-mac-installer` repo (M4+ not supported); take a backup, ensure macOS 15+, free space, and power/network readiness. Installation is pre-release/rc; proceed knowing there is no recovery key.
- **Scenario:** Intel Mac → **How to use:** macOS will be completely wiped; take a Time Machine backup, disable Secure Boot, install from USB; read manual 44 for Wi-Fi/T2/audio/sleep limitations.
- **Scenario:** Regular PC/laptop → **How to use:** Try it in a VM (VirtualBox/VMware/Parallels) first; verify Wi-Fi, GPU, fingerprint, and sleep compatibility; disable Secure Boot/TPM, save your LUKS passphrase, and disable BitLocker first if dual-booting Windows.
- **Scenario:** Updates → **How to use:** Stay on the stable channel, use `omarchy update` (no direct `pacman -Syu`), rely on pre-update snapshots, and keep a recovery USB handy.
- **Scenario:** Agent security → **How to use:** Keep `passwordless sudo` off or short-lived such as 15 min; do not launch agents in "continue without asking" mode on untrusted repos; keep API keys in a separate profile.
- **Scenario:** Customization → **How to use:** Learn themes via `omarchy theme`/manual 06 and hotkeys via manual 07; start with small tweaks to Lua/Hyprland configs; going outside the omakase setup requires Arch knowledge.
- **Scenario:** Reporting issues → **How to use:** Search issues/Discord first; report with hardware details (model, kernel, `omarchy` version) and `omarchy` logs.

## Alternatives
- **Staying on macOS** — least friction on Apple Silicon; use a VM for a Linux experience.
- **Asahi Linux** — pure Linux on Apple Silicon; lacks Omarchy's desktop layer.
- **Arch + Hyprland (manual/archinstall)** — full control, no omakase; much more setup work.
- **CachyOS / EndeavourOS** — Arch-based, easier installation; no pre-built desktop/theme suite.
- **NixOS + omarchy-nix port** — declarative and reversible; not a 1:1 clone of Omarchy.
- **Fedora/Ubuntu (GNOME/KDE)** — broader hardware/support, less aesthetic polish and tiling.
- **Pop!_OS / Windows + WSL** — more familiar; no Hyprland/Quickshell experience.
- **Steam Deck + deckarchy** — gaming-focused handheld variant.

## Verdict summary
- ✅ **Use:** If you want an aesthetic, cohesive, out-of-the-box daily driver on Linux; if you are eager to learn Hyprland/Arch; if you want to repurpose an Intel Mac or try it alongside macOS on an M1–M3 Mac (accepting pre-release risk); or if you want agent-era tools in a single panel.
- ❌ **Skip:** If you are on an M4 or newer Mac (no support); if you cannot risk your only machine or will not take backups; if you do not want to disable Secure Boot; if you need enterprise support/SLA and a long-term single-vendor guarantee; if you do not have time to learn tiling/Wayland; or if you do not want to grant agents broad autonomy.
