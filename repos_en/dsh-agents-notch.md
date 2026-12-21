# dsh-agents-notch — Screen notch for Windows showing which DeepSeek Harness sessions are waiting on you

**Repo:** https://github.com/iArxic/dsh-agents-notch · **Language:** C# (WPF) + JavaScript · **License:** MIT

## What does it do?
Opens a small always-on-top "notch" at the top of the screen; each DSH session appears as a robot, making it obvious at a glance which one is running, waiting on you, finished, or errored. When a session starts waiting for your input, the notch turns into an alert with the reason and an **Open** button that switches directly to that session with one click. The goal is to eliminate window switching just to check whether one of several open sessions is waiting on you.

## Use cases
- **Running parallel agents:** Seeing which of 3–5 concurrent sessions is awaiting approval or a reply
- **Preserving focus:** Monitoring status while working in a browser or another app without switching back to DSH
- **Long task tracking:** Viewing the tool, step, and context fill of a long turn on a single line
- **Quick switching:** Bringing the relevant session to the front via **Open** from the alert or board (from minimized or system tray)
- **Completion/error management:** Dismissing finished or errored sessions with the ✕ on their row
- **Presentation/multi-display monitoring:** Moving across multiple monitors and anchor points (`anchor`/`screen`)

## Pros
- **Fills a real gap:** The sidebar is only visible when the app is in front; the notch answers "which session is waiting" even while you're in another window
- **Thoughtful UX:** Never steals focus, ghosts on mouseover and passes clicks through to the window underneath, hides in fullscreen apps, opens immediately when nudged against the top edge, and respects reduced-motion settings
- **Honest metrics:** Doesn't show a percentage bar if the context budget is unknown, showing only token counts (no "percentage against a made-up denominator"); if the host stops responding, the notch turns gray and displays the last signal timestamp
- **Lightweight plugin, self-contained window:** The plugin is ~30 KB; the window is downloaded as a separate single-file executable from GitHub releases, verified with SHA-256, and requires no .NET installation
- **Local and transparent:** Data lives under `$DSH_HOME/state/agents-notch/`; no network traffic beyond the initial download, everything stays on the machine
- **Testable:** With 65 tests and `desktop/fixtures/`, every state and expression can be screenshotted without running the harness; all images in the README were generated using the window itself
- MIT-licensed, settings apply immediately (no restart required)

## Cons
- **Windows 10/11 x64 only:** No macOS or Linux build, not even partial; `package.json` explicitly declares `"os": ["win32"]`. If you're on macOS, this plugin effectively doesn't exist for you
- **Tiny community:** 7 stars, 0 forks, solo maintainer, two-and-a-half-week-old project. No guarantees on long-term maintenance or community support
- **No DSH version gate:** The manifest declares no DSH version constraint, so installation on an incompatible DSH isn't blocked. The host half relies on internal interfaces like `session/event`, `ctx.agents`, and `ctx.webServer`; a DSH update can silently break it. The README itself admits "nothing is checked"
- **Unsigned binary:** Triggers a SmartScreen warning on first launch, and the 65 MB window binary is downloaded from GitHub; if offline or downloads are blocked, the notch won't open
- **Window cannot be dragged:** Fixed by design; position only changes via `anchor` and `screen` settings, and two windows cannot run simultaneously (mutex)
- **Exiting from the tray menu isn't permanent:** "Quit" is a one-hour snooze; the host brings the notch back. Without knowing this, the behavior looks "broken"
- **External dependency for finished rows:** Proper dismissal of rows depends on the `session-finished` plugin's HTTP route; without it, they are cleaned up after a 15-minute fallback timeout
- **Building the window requires a separate skill set:** Needs WPF/C# and the `dotnet` SDK; contributing to the JS side is easy, while contributing to the visual side is harder

## Repo health
- **Live (2026-12-03):** Stars: **19** · Forks: **0** · Open issues/PRs: **0** · Last push: 2026-11-10 · Latest release: **v0.2.1** (2026-11-10)
- Last commit: **October 30, 2026** · Stars: **7** · Open issues: **0** · Latest release: **v0.1.9 (October 30, 2026)**
- Assessment: **Active, though niche and young.** 39 commits and 9 releases in two and a half weeks show a steady development pace; on the other hand, there have been no commits for 9 days, the user base is near zero, and there is only a single maintainer. "Solid as a personal tool, not production infrastructure" is an accurate assessment.

## Best practices
- **Install:** `dsh plugin --profile web add dsh-agents-notch` (adjust the name if your profile differs). The window downloads on first run; if the notch doesn't appear, check the last line of `$DSH_HOME/state/agents-notch/host-report.jsonl` — it logs where it looked for the window, whether the download succeeded, and the fix command.
- **Context budget:** Set `contextBudget` to your actual window size (`1000000` for DeepSeek V4 routes in this build); leave it `null` if unknown. Seeing token counts is more honest than a percentage with a fabricated denominator.
- **Finished rows:** Also install the `session-finished` plugin and dismiss rows via the ✓ in the sidebar; otherwise finished sessions stay on the board for 15 minutes.
- **Intrusive alerts:** Set `alerts: needs-you` if you only want question/error notifications, or `off` for complete silence. The defaults `hoverMode: ghost` and `holdMs: 1600` hit the right balance for most people.
- **Offline/corporate setup:** Place the window manually using `autoDownload: false` + `tools/install-window.ps1`, or point `downloadUrl` to an internal mirror; plan ahead for SmartScreen approval since the binary is unsigned.

## Alternatives
- **dsh-desk-pet** — Solves the same need on macOS (seeing agent status on the desktop) with a native macOS window; use this on macOS instead of the Windows notch.
- **dsh-hud** — If you want to stay inside the app and view session, model, token, and context info in a panel; no desktop overlay or "waiting on you" alert.
- **dsh-better-sidebar** — For tracking task/subagent topology and background jobs in the sidebar; not visible when the app isn't in front.
- **dsh-status-rotator** — If you only want cosmetic status-line rotation; does not surface functional status information.
- **DSH's built-in session list** — An extra layer is unnecessary if you only run a single session or don't mind switching windows.

## Verdict summary
- ✅ **Use:** If you run multiple DSH sessions concurrently on Windows 10/11 x64 and want to see which session is waiting on you without switching windows.
- ❌ **Skip:** If you use macOS or Linux (no support); unsigned binaries are prohibited in your corporate environment; you don't want a plugin tied to internal DSH APIs without version guarantees; or you only work in a single session.
- ↻ **2026-12-03 check:** No commits since November 10 (23 days), **19** stars, 0 forks. The "active" characterization has weakened; "solid as a personal tool, not production infrastructure" still holds.
