# tailremote — a 0.5 MB native remote desktop server that opens your desktop in any browser over Tailscale or LAN

**Repo:** https://github.com/LewisOrton/tailremote · **Language:** C · **License:** AGPL-3.0

## What does it do?
You install a tiny ~0.5 MB native host on the machine you want to control (macOS, Windows, or Omarchy/Arch+Hyprland); no app is needed on the viewer side. The host captures the screen using hardware HEVC/H.264 up to 120 fps and streams P2P directly to a browser over a Tailscale WireGuard tunnel or LAN/VPN using a custom C11 WebRTC engine (`TailRTC`). There are no cloud accounts, vendor relays, or telemetry: the connecting browser opens `https://<machine>.ts.net:7443`, and the session is encrypted with DTLS-SRTP.

## Use cases
- Accessing a home workstation, Mac mini, or Windows PC on your Tailscale network from a phone or iPad browser
- Spinning up virtual HiDPI displays on headless Mac and Windows machines for remote desktop access
- Managing Arch Linux machines running Omarchy/Hyprland from a browser with PipeWire audio and clipboard sync
- Homelab users wanting zero-subscription, account-free remote access to their servers/targets with no cloud detours
- Everyday desktop tasks requiring clipboard paste, drag-and-drop file transfer, and remote lock-screen/UAC unlocking
- Having an AI agent set up remote access via CLI and `SKILL.md` ("set up remote access on this machine," featuring agent-friendly plain-text output)

## Pros
- Truly tiny: signed macOS DMG is 0.54 MB, Windows installer is 0.52 MB, Omarchy package is 272 KB; no Electron/Qt/FFmpeg
- Zero viewer-side install: Chrome, Safari, Edge, and mobile browsers connect directly
- No vendor cloud, accounts, seat limits, or relays; AGPL-3.0 source code is auditable, and releases are Apple notarized + SHA-256 verified
- Custom C11 `TailRTC` engine and `TailHTTP` server; published benchmarks claim substantial latency and size advantages over libwebrtc/competing libraries
- Desktop conveniences across macOS, Windows, and Omarchy: virtual displays, remote unlock, clipboard sync, file drop, and Wake-on-LAN
- Rapid development: launched December 2, with 13 releases and v2.3.2 in 19 days

## Cons
- Very young project: first commit December 2, 2026; at 19 days old, surprise bugs and fast breaking changes should be expected
- Solo developer and "closed to open contributions" policy: external PRs are auto-closed, contributor count is 1; bus-factor risk is real
- Heavy prerequisites: requires Tailscale (or LAN/VPN) + proper ACLs/firewall; if `tcp:7443` and `udp:*` aren't open from viewer to target, ICE stalls at `checking`
- No ad-hoc support flow: unlike TeamViewer/AnyDesk, there's no code-based flow to connect to a non-technical user
- Platform constraints: macOS Apple Silicon (13+) only, Windows x64 (10/11) only, Linux Arch + Hyprland/Omarchy only; Debian/Ubuntu, GNOME, KDE, Sway, and X11 are unsupported
- Direct Network mode serves the UI and signaling over plain HTTP; ports should never be exposed outside a trusted LAN/VPN
- Not suited for gaming or color-critical work: no HDR, 4:4:4 chroma, or gamepad passthrough (4:2:0 SDR desktop-focused)
- Benchmarks are self-published by the developer; independent user feedback is still limited (one review on December 16 and a handful of issues)
- AGPL-3.0: if you modify the code and offer it as a service, you must disclose the source

## Repo health
- **Data as of 2026-12-22:** Stars: **13,115** · Forks: **1,123** · Open issues/PRs: **46** · Last commit: **2026-12-21** · Latest release: **v2.4.0** (2026-12-21) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and release v2.4.0 2026-12-21; in the 20-day-old repo, daily commit/release pace continues with 13,115 stars and 1,123 forks.

## Best practices
- **Initial setup (home office):** Enable HTTPS Certificates in Tailscale Admin Console → install the signed DMG/EXE/package on the target machine → open `https://<machine>.ts.net:7443` in your browser. If using restrictive ACLs, allow `tcp:7443` + `udp:*` from viewer to target or ICE will hang.
- **Safe remote access boundaries:** Instead of exposing to the public internet, restrict LAN/VPN mode to trusted networks or inside Headscale/NetBird/ZeroTier/WireGuard; never port-forward plain HTTP mode to the internet since the token travels in the URL.
- **If lock-screen/UAC access is needed:** Enable the optional Remote Unlock helper only if truly required; it is a local privileged service and expands the attack surface.
- **Headless/virtual display:** On a headless Mac, create a HiDPI virtual display with `tailremote display add --width 1920 --height 1080 --hidpi`; on Windows, don't skip SHA-256 verification during the 1-click VDD setup.
- **Agents or automation:** Use `tailremote status` output (URL, displays, permissions, sessions) for diagnostics and monitoring; pass the repo's `SKILL.md` path to an AI agent for setup.
- **Pre-production pilot:** Pilot on a critical machine for a week first, watch release notes (changes land fast), and test scenarios like Intel GPU hardware encoders, multi-monitor setups, and 120 Hz virtual displays on your own hardware (open issues: #46, #97).

## Alternatives
- **RustDesk** — if you want broad Linux/Windows/macOS support, self-hosted relays, and code-based connections
- **Moonlight + Sunshine** — if low-latency streaming with gaming, HDR/4:4:4, and gamepad support is the priority
- **Parsec** — for color accuracy/gaming and a mature client, if mandatory accounts and Warp fees are acceptable
- **TeamViewer / AnyDesk** — if you provide ad-hoc support via code/ID to non-technical users
- **Chrome Remote Desktop / Windows RDP / Tailscale SSH** — if minimal setup and simple remote access are enough
- **WayVNC / xrdp / GNOME Remote Desktop** — for Linux machines running X11 or GNOME/KDE desktops

## Verdict summary
- ✅ **Use if:** You already use Tailscale or LAN/VPN and want to manage macOS (Apple Silicon) / Windows x64 / Omarchy machines from a browser with no accounts and no relays; a 0.5 MB auditable codebase and daily development are advantages for you.
- ❌ **Skip if:** You need to provide code-based remote support to non-technical users; you run Debian/Ubuntu/GNOME/KDE/X11 on Linux; you want HDR, 4:4:4 chroma, or game streaming; enterprise SLA, multi-maintainer support, and long-term API stability are required.
