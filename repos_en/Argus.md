# Argus — Fast, modern Windows 10/11-only Task Manager and system monitor written in Rust and GPUI Kit

**Repo:** https://github.com/Ray-lea/Argus · **Language:** Rust · **License:** AGPL-3.0

## What does it do?
Argus is a Rust-based Windows alternative to the built-in Task Manager that shows processes, performance, history, network connections, services, and startup items in one window. According to its own benchmarks, tab switching and sorting are markedly faster than the built-in Task Manager, and it retains 30 days of resource history. It can optionally replace Task Manager (Ctrl+Shift+Esc), provide desktop/taskbar/tray monitors, and expose read-only queries to local AI clients over MCP (disabled by default).

## Use cases
- Finding a lagging, frozen, or slow program and terminating its entire process tree at once; defining rules to apply priority and efficiency mode on every launch
- Answering "why did my PC slow down yesterday at 15:05?" from the History page by inspecting the heaviest processes of that past hour (30-day default retention)
- Drag-and-dropping to find which process is locking a file or registry key; finding which process is listening on or connected to a port like `port/8080` and killing the connection
- Monitoring per-core CPU frequency/temperature/power, GPU, memory, SMART disk health, and network speed on a single Performance page
- Enabling, disabling, or deleting services and startup items (including non-system scheduled tasks)
- Running a new task (with five identity options), restarting Explorer, and capturing memory dumps

## Pros
- Measured speed claims: project docs report 739 ms idle cold startup vs. 2,970 ms for the built-in manager, and under 100 ms for sorting/row selection even on a busy machine (self-measured, test conditions documented)
- Bundles missing pieces in one app: file locks, connection/port owners, potential resource leak indicators, and 30-day history—eliminating separate utilities
- Privacy: no usage telemetry or automatic crash reporting; settings, history, and logs stay local, and the privileged service and kernel sensor are opt-in
- Polished localization and UI: 14 languages (including Turkish), Mica material, system theme/accent color tracking, installer and portable builds, and in-app update channels
- Strong documentation: known issues, compatibility limits, and benchmark conditions are clearly stated; high release velocity despite being very new

## Cons
- Windows only: requires Windows 10 22H2 (19045)+ / Windows 11, x64 or ARM64, and DirectX 11; no macOS or Linux alternative
- Very young and pre-1.0: created on October 12, 2026 and still at v0.9.x; ~33K stars in two months reflects viral growth, not maturity; 202 open issues + 29 open PRs
- License restriction: AGPL-3.0 (or-later) copyleft license; more restrictive than MIT/Apache projects if you plan to modify and distribute or expose it over a network
- Privilege and driver surface: Task Manager replacement, elevated copy, and CPU temperature readings install a privileged service/binary under Program Files and the PawnIO kernel driver; sensor coverage depends on hardware/firmware, and drives using vendor storage drivers won't show temperature or SMART health
- False-positive security alerts: because Task Manager replacement writes an IFEO `Debugger` value, antiviruses like Kaspersky and Malwarebytes may repeatedly flag it (documented known issue)
- Speed advantage relies on self-benchmarks: no independent verification found via web search; file-lock scanning can return incomplete results on protected processes or timeouts, and records prior to v0.5.0 cannot be read in History

## Repo health
- **Data as of 2026-12-23:** Stars: **33,384** · Forks: **1,101** · Open issues/PRs: **231** (202 issues + 29 PRs) · Last commit: **2026-12-22** · Latest release: **v0.9.2** (2026-12-21) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-23): **active** — last commit on 22 December 2026 and latest release v0.9.2 came out on 21 December 2026; the two-month-old project with 33k+ stars is moving fast.

## Best practices
- **Replacing daily Task Manager:** Start with the portable build and invoke it with Ctrl+Alt+Esc for a while; only enable replacement (Ctrl+Shift+Esc) once you're happy with it. If your antivirus alerts, restore Windows Task Manager via Settings → Permissions.
- **Diagnosing slowdowns:** Pick a time range on the History page and click the hour on the graph to see the heaviest processes at that moment. Checking History rather than the live graph answers "why did it lag this afternoon."
- **Locked files / port conflicts:** Drag the file or folder into the window to find the locking process; during development, search the port on the Connections page and inspect the owning process before killing `8080`.
- **Temperature/power readings:** Enable the kernel sensor separately (PawnIO driver) if you want CPU temperature and confirm your hardware is on the supported list; if missing, check for driver/model limitations first.
- **AI queries:** Enable MCP access only if needed and after verifying it stays read-only; it ships disabled by default, and leaving it off is safest on sensitive machines.

## Alternatives
- **Windows Task Manager** — if zero-install, built-in quick checks are enough or corporate policy bans third-party tools
- **System Informer (Process Hacker)** — if you want a long-mature, community-backed tool for deep process trees, handles/modules, and advanced inspection
- **Process Explorer (Sysinternals)** — Microsoft's official, signed, long-standing process tool; if you want to avoid Argus's immaturity during corporate/security audits
- **LibreHardwareMonitor / HWiNFO** — if sensor/hardware monitoring is your main need and you don't need a process manager
- **Resource Monitor (resmon)** — if you want zero extra installs for connection and file-handle checks

## Verdict summary
- ✅ **Use:** You're a Windows user frustrated by the built-in Task Manager's 60-second graph and blindness to file locks and ports; 30-day history, lock/port lookup, and a snappy UI would genuinely speed up your workflow; and you're willing to try the portable build first.
- ❌ **Skip:** macOS/Linux support is required; you don't want to hand over Task Manager replacement and a kernel driver on a critical work machine to a pre-1.0, two-month-old project; the AGPL restriction doesn't fit embedding your code; or you don't want to deal with antivirus IFEO alerts.
