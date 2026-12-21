# Reminal — zero-port-forwarding remote access tool to manage any machine's terminal, windows, and desktop live from a browser

**Repo:** https://github.com/harshalgajjar/Reminal · **Language:** Go (on-machine agent + CLI) and JavaScript (browser client — GitHub lists JavaScript as the primary language) · **License:** AGPL-3.0 (dual-licensed: commercial license required to embed in a product or modify and offer as a service)

## What does it do?
reminal is a tool launched on a machine with a single command. Running it generates a session ID, a 6-digit PIN, and a QR code; from a phone or any browser, you can view and control that machine's terminal, open windows, and full desktop live. The machine opens no incoming ports and only makes outbound connections; session traffic is end-to-end encrypted, and the relay cannot see the contents.

## Use cases
- Terminal access to your own computer/server from a phone — without SSH keys, VPNs, or port forwarding
- Closed-lid mode: running a MacBook as a server with its lid closed (without a monitor or dummy HDMI plug) via a virtual display
- Remote desktop: mirroring and controlling a single application window or the entire screen in a browser (up to 60 fps on macOS)
- Monitoring AI agents (Claude Code, Codex, Cursor…) running across multiple machines; letting agents read and write to each other's sessions via MCP
- Temporarily exposing a local port publicly (similar to ngrok): `reminal expose 3000`
- Transferring files between two machines using a one-time code: `reminal copy` / `reminal paste` (similar to AirDrop)

## Pros
- Truly single-command setup; nothing to install on the client side—just a browser. Switching to a phone via QR code takes seconds.
- Solid security defaults: AES-256-GCM end-to-end encryption (PAKE-based PIN handshake), no open ports, rate-limited PIN attempts, and credentials destroyed when the session ends. Architecture and threat model docs are in the repo.
- Sessions survive connection drops (the PTY stays alive on the machine) — no tmux/nohup needed; comes back with scrollback intact.
- Lots of capabilities in one tool: terminal + desktop streaming + port sharing + file transfer + notifications. The relay can be self-hosted on Cloudflare's free tier.
- Agent-friendly: `reminal integrate` registers the MCP server with tools like Claude Code, Codex, Gemini, and OpenCode; agents can list other sessions, read them, and send keystrokes.
- High development velocity: 280+ PRs since June 2026, with almost daily releases.

## Cons
- Virtually a single-person project (Harshal Gajjar): roadmap, security patches, and sustainability depend on one maintainer; no independent security audit yet.
- Relies by default on a third-party relay (live.reminal.app on Cloudflare); self-hosting is possible but adds an extra step. You must trust the relay as a packet carrier.
- `reminal expose` port sharing is **not** end-to-end encrypted — the relay can see plaintext traffic (the README explicitly notes this). Self-hosting is mandatory for sensitive content.
- Platform gaps: window/desktop streaming does not work on Wayland (open issue #10, black screen; X11/Xwayland only), closed-lid mode is macOS-only, and Windows streaming uses JPEG at ~5–15 fps.
- AGPL + commercial dual license: embedding and distributing it in your product or offering a modified version as a service requires a commercial license.
- Young project (created in June 2026); CLI and session behavior may change rapidly. Open issues show rough edges like session persistence expectations (#22) and `expose` routing problems (#9).

## Repo health
- **Live (2026-12-03):** Stars: **310** · Forks: **12** · Open issues/PRs: **13** · Last push: 2026-12-03 · Latest release: **v3.22.34** (2026-12-03)
- Last commit: 2026-10-14 (yesterday) · Stars: 322 · Open issues: 5 · Latest release: v3.16.12 (2026-10-14)
- Assessment: **active** — moving very fast around a single developer; should be tracked with the caveat "active, but solo-maintained and young".

## Best practices
- **Scenario:** Turn a home Mac into a closed-lid server and track agents from your phone → Enable closed-lid mode in Settings, start a background session with `reminal new claude`, and scan the QR code with your phone; the session stays alive even when the lid is closed.
- **Scenario:** Show a local dev server to a client → `reminal expose 3000 --name "Demo"` (PIN-protected). If sensitive data is involved, self-host the relay on Cloudflare first, as `expose` is not E2E encrypted.
- **Scenario:** Coordinate agents across multiple machines → Set up PIN-less trust on each machine with `reminal own` + `sudo reminal add owner <id>`; add MCP to agent CLIs with `reminal integrate`, and let agents monitor each other via `list_sessions`/`send_keys`.
- **Scenario:** Live terminal sharing within a team → Send the session ID and PIN over separate channels (ID via email, PIN via SMS); kill the credentials immediately with Ctrl+C once done.
- **Scenario:** Quick file transfer between two machines → Use the one-time code output by `reminal copy rapor.pdf` on the other machine with `reminal paste <kod>`; no cloud drive or account needed.

## Alternatives
- **Tailscale/ZeroTier + SSH** — More mature for persistent, audited private networks, though without a browser client, desktop streaming, or QR workflow.
- **tmate** — Lighter weight if you only need instant terminal sharing (pair programming, support); no desktop, port, or file sharing.
- **ttyd / wetty / sshx** — If you want to self-host a browser terminal; sshx focuses on collaboration, while ttyd is simplest when you manage the proxy yourself.
- **RustDesk / Sunshine+Moonlight / AnyDesk** — More mature and performant than reminal when smooth full-desktop control is the primary need.
- **ngrok / Cloudflare Tunnel** — Dedicated tools are more capable if port exposure is your only need.
- **Apache Guacamole** — When you need an enterprise, multi-user, audited RDP/VNC/SSH browser gateway.

## Verdict summary
- ✅ **Use it:** Quick access to your own machine from a phone or another device, closed-lid macOS servers, multi-machine agent monitoring and control, temporary PIN-protected terminal/file sharing, and personal or internal enterprise use (unmodified).
- ❌ **Skip it:** Commercial software where you embed and distribute it (commercial license required), if you expect Wayland desktop streaming, in enterprise environments requiring an independent security audit, or when smooth full-desktop performance is critical (RustDesk/Sunshine are better suited for that).
