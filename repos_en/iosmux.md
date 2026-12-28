# iosmux — an MIT Rust toolkit that builds Apple apps from Linux and opens a single MCP door to coding agents

**Repo:** https://github.com/minpeter/iosmux · **Language:** Rust · **License:** MIT

## What does it do?
iosmux is a single MIT-licensed Rust binary — and MCP (Model Context Protocol, the standard that lets agents call tools) server — for building, running, inspecting and shipping Apple apps from a Linux machine (with a remote Mac when needed). It unifies a VM-less Linux simulator (x86sim), transparent remote `xcodebuild`, physical USB/Tailscale iPhones, an ARM64 vphone and visual QA (quality checks) behind one `IosDriver` interface. Coding agents use the default 15-tool profile to build and run, tap, screenshot and execute flows, while TTL leases/locks keep parallel agents and OOM (out-of-memory) crashes from colliding.

## Use cases
- One-command dev loop: `iosmux dev ./MyApp --wait-secs 60` — build from Linux, take a lease, deploy, get a live AX (accessibility) tree and screenshot
- An MCP door for agents: stdio or HTTP MCP server for Claude Code/Cursor/Codex (15-tool agent / 49-tool full profile), plus the web Mission Control panel
- Parallel agent fleets: FIFO wait-queued TTL leases, a 2-phase host lock and RAM/disk headroom gates run many agents without locking the machine
- Automated visual QA: `iosmux-qa` for popups, HIG/WCAG contrast audits, Figma visual diffs and cold-launch profiling
- Shrinking a broken flow: `iosmux shrink` uses Zeller's ddmin to reduce a failing multi-step TOML/JSON UI flow to a 1-minimal reproducer
- Sign and ship: `.app`→`.ipa` packing, re-signing with `zsign`/`codesign`, and USB/TestFlight distribution (`ship`, safe dry-run by default)

## Pros
- One binary, many lanes: Linux x86_64, Linux ARM64 and macOS Apple Silicon hosts are driven with the same commands, and Mission Control (`iosmux ui`, :7777 with live MJPEG) ships in one process
- Designed for agents: a focused default 15-tool profile and 49 tools in full; AX `rev` caching, Set-of-Mark JPEG screenshots, and session recording → flow compilation
- Serious collision protection: fail-closed `flock`, per-slot `max_concurrent_sims`, RAM/disk headroom gates, authoritative remote Mac locks over SSH, and heartbeat/fencing-token leases
- Licence isolation spelled out: every crate is MIT; external tools such as GPL-3.0 x86sim, PolyForm macbox and GPL-2.0 vphone are invoked out-of-process via CLI/SSH/sockets, never linked or redistributed
- Transparent speed numbers: the v0.12.1 snapshot tables x86sim screenshots at 3.7 ms and remote-Mac simctl launch at 0.73 s per lane
- Active release tempo: created December 20, v0.17.1 released December 27; `doctor --fix` offers a dry-run plan and SHA-256-verified installs for missing tools

## Cons
- Single contributor: GitHub shows 1 contributor, so maintenance, security response and release pace for a toolkit this size rest on one person
- Heavy external dependencies: real use wants x86sim, peek/paron/xtool, a remote Mac/macbox, go-ios/agent-iphone, zsign and SSH access; provisioning all of that is harder than installing iosmux itself
- The licence matrix needs care: the MIT core is clean, but the GPL/PolyForm parts it calls carry their own licences; fleet-side use needs a separate review
- Very young and fast-moving: v0.17.x, seventeen minor releases in seven days — interfaces and MCP tool names can shift quickly, so pin your CI fleet accordingly
- A broad complexity surface: 49 tools, 5 lanes, leases/locks/ephemeral clones, a QA matrix — learning and debugging cost is high for a small team
- Scale claims are self-measured: 300-sim and jetsam notes are in the repo with no independent verification, and the physical-iPhone lane is exposed to RSD/WebDriverAgent fragility

## Repo health
- **Data as of 2026-12-27:** Stars: **127** · Forks: **11** · Open issues: **0** · Last commit: [2026-12-27](https://github.com/minpeter/iosmux/commit/f123c35132929ebb924b67d5fca281f57611d52e) · Latest release: [v0.17.1](https://github.com/minpeter/iosmux/releases/tag/v0.17.1) (2026-12-27) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/minpeter/iosmux)
- Assessment (2026-12-27): **active** — created December 20 with v0.17.1 on December 27; despite a single contributor the release tempo and CI visibility are high and there are no open issues.

## Best practices
- **Scenario:** First install and health check → **How to use:** After `cargo build --release`, run `iosmux init` for auto-discovery, then `iosmux doctor --preflight` (under half a second) and `--strict` when needed; read the `doctor --fix` dry-run plan before installing tools with `--apply`
- **Scenario:** Connecting a coding agent → **How to use:** Start with the default `--profile agent` (15 tools) over stdio MCP in Claude Code/Cursor; if you use HTTP, pass the token via `--bearer-token-env` and never expose a tokenless endpoint beyond loopback
- **Scenario:** Preventing parallel-agent collisions → **How to use:** Use the FIFO lease queue with `--wait-secs`, size the TTL to the job, watch remote locks with `iosmux lock status --host macbox`, and break stale locks with `--stale-only`
- **Scenario:** Shrinking a broken UI flow → **How to use:** Reduce the failing TOML/JSON flow with `iosmux shrink` to a 1-minimal reproducer and run it in CI with JUnit XML; keep secrets out of logs with `type --secret`
- **Scenario:** Visual QA before shipping → **How to use:** Diff a fresh screenshot against the Figma baseline with `iosmux diff`, report HIG audits and cold-launch TTID/TTFD with `--json`, and preview the signing step with a `ship` dry run first

## Alternatives
- **idb (Meta's iOS Development Bridge)** — if you want established iOS simulator/device automation on macOS only; no Linux lane or MCP agent profile
- **go-ios / agent-iphone alone** — if physical-iPhone USB control is all you need; you build the build, lease, QA and Mission Control layers yourself
- **Maestro / Appium** — if your focus is UI test flows; no simulator fleet, remote xcodebuild or signing pipeline
- **x86sim alone** — if you only want the VM-less Linux x86 simulator; no multi-lane unification or lock protection from iosmux

## Verdict summary
- ✅ **Use:** If you develop iOS from Linux with coding agents and want the one-command loop plus an MCP door; if you will run parallel agents under lease/lock protection and accept the external-tool dependencies.
- ❌ **Skip:** If you cannot carry the single-maintainer v0.17.x tempo risk; if you work in Xcode on macOS alone; if you would ship to production without reviewing the GPL/PolyForm fleet licences; or if a small toolset is enough.
