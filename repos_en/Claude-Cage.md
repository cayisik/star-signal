# Claude-Cage — Desktop workbench that confines Claude Code and Claude Desktop inside a network- and fingerprint-isolated local Debian VM

**Repo:** https://github.com/Lee-xeo/Claude-Cage · **Language:** Go · **License:** MIT

## What does it do?
Runs Claude Code and Claude Desktop in a lightweight Debian 13 virtual machine (Lima + gvisor-tap-vsock) separated from the host computer, bringing a terminal, browser, code-server editor, and Claude Desktop together in one window. It routes network traffic through its embedded Mihomo core and the user's proxy node, aligning fingerprint settings such as timezone and language with the proxy IP. The goal is to reduce account-restriction and network-leak risks while using Claude; any call leaving the environment goes through MCP plugins with permission prompts and explicit approval.

## Use cases
- Running Claude Code in a VM separated from host SSH keys, session cookies, and personal files.
- Developing projects in the same workbench with terminal + browser + editor while deliberately sharing the project folder.
- Managing multiple Claude Code subscriptions: quota tracking, assigning accounts to new sessions, resuming past sessions with authorization.
- Importing Clash/Mihomo subscriptions and building chained proxies in scenarios requiring a distinct exit IP and fingerprint; if a critical network check fails, the environment stays offline.
- Resuming a desktop session from your phone (Android/iPhone), granting tool approvals, or using the remote browser.
- Installing the environment on your own Linux VPS over SSH to keep data and tasks on the server; connecting to devices on a private network via Tailscale.
- Granting Claude limited, supervised host capabilities (desktop keyboard/mouse, Office docs, Blender, CLI) via MCP-based plugins.

## Pros
- Easy installation: prebuilt packages for macOS/Windows/Linux; users don't need to install Go, Node.js, Docker, or Clash—the package includes the workbench and proxy core.
- Solid security posture: fail-closed networking model with no fallback to direct connections; if critical checks fail or evidence is missing, outbound networking halts.
- Identical Debian 13 environment across all three platforms; requires no extra KVM setup in the Linux kernel.
- Broad scope: terminal, browser, code-server, noVNC remote desktop, Claude Desktop, mobile companion, SSH/VPS deployment, MCP plugin marketplace (cage-plugins in a separate repo).
- Transparent boundaries: the README explicitly notes that shared project folders will be modified directly, projects under the same config share the environment, and network controls do not guarantee avoiding platform restrictions.
- Fast, lively development: v0.2.7 ~7 weeks after launch; nearly daily commits, releases/release candidates every two days.

## Cons
- Proxy required: Cage does not supply a proxy service or Claude accounts; providing a reliable upstream node is the user's responsibility. Host-local Clash/Mihomo/sing-box at `127.0.0.1:7890` cannot serve as upstream.
- Immaturity: version 0.2.x; open issues include Google login "insecure browser" warnings in Firefox ESR on Windows, repeated Turnstile loops (600010) on claude.ai login on Linux, broken Backspace after Win+Space on Windows, and clipboard image paste bugs on macOS.
- Honest boundary warning: isolation is not a full security audit; network controls don't guarantee preventing account bans. The README explicitly says "platform restrictions" rather than "legal risk."
- No project isolation: all projects in the same Cage configuration share the same VM, tools, accounts, and filesystem; an agent in one project can access another's files.
- Update friction: macOS and signed Windows builds can update over proxy, whereas unsigned Windows preview and Linux can only be updated manually; tasks must be stopped before updating.
- Linux deployment involves extra setup steps and Intel Macs have a separate verification flow; as a fast-moving project, breaking-change risk is high.

## Repo health
- Stars: **12,192** · Forks: **1,413** · Open issues: **221** (9 open PRs) · Last commit: **2026-12-21** · Latest release: **v0.2.7** (2026-12-19) · Pre-release: v0.2.8-rc (2026-12-20) · Created: 2026-10-31 · Not archived · MIT license; embedded Mihomo GPL-3.0
- Assessment: **active** — over 12K stars in 7 weeks since creation; commits and releases continue every few days, while issue volume is growing quickly.

## Best practices
- **First trial with a disposable account:** Test first with a non-sensitive project folder and a fresh Claude account; confirm all critical checks show "passed" in Cage's built-in network and isolation dashboard. Cross-check that outbound traffic actually exits from the proxy IP.
- **Prepare the proxy chain ahead of time:** Import your Clash/Mihomo YAML subscription or local config, select a node, and add relay then exit nodes if needed. Do not use `127.0.0.1:7890` on the host as upstream; Cage rejects it.
- **Select shared folders deliberately:** Project edits affect host files directly; use Git and open a separate Cage config/environment for each project. SSH keys, browser profiles, and Claude session cookies are not imported; they must be brought over deliberately.
- **Least privilege on plugins:** Host plugins include permission declarations and approval dialogs; install only plugins you need, and choose "always allow" and MCP tool permissions deliberately.
- **Stop and back up before updating:** Persistent workspace and session data live on the virtual disk; save tasks and stop any running agents before updating. Remember Linux updates require manual installation.

## Alternatives
- **agent-vm (sylvinus)** — the leaner base Cage originated from; if Claude Code + basic file isolation suffices and you don't want network/fingerprint management.
- **zbateson/claude-cage** — if filesystem isolation, a git filter, and iptables-based allowlist/blocklist suffice (no sudo required, lighter).
- **jcdentonintheflesh/claude-cage** — if you want a simple Docker-based sandbox locked to a single folder.
- **Plain Lima / Docker + devcontainer** — if you already know this stack and want to build network, fingerprint, and mobile management yourself.
- **Anthropic's official sandbox/permission mechanisms** — if a simple, officially supported boundary without platform-restriction concerns suffices and you don't need Cage's proxy and account management layer.

## Verdict summary
- ✅ **Use:** You want heavy separation of Claude Code/Desktop from your host machine, a distinct exit IP and fingerprint, single-pane management of multiple Claude subscriptions, or session handoff from your phone; you already have a proxy node and can tolerate the fragility of 0.2.x releases.
- ❌ **Skip:** You don't want proxy/account management and only need a simple file sandbox; you require a stable, API-settled production tool with low issue load; or you enforce isolating every project behind its own security boundary (projects in the same config share the same VM).
