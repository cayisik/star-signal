# Glint — Native macOS app that displays AI quota status and background agent activity in the notch

**Repo:** https://github.com/Aetherixdevtr/Glint · **Language:** Swift (AppKit) · **License:** MIT

## What does it do?
Glint is a compact indicator app that sits in the notch (the black camera cutout area at the top center of a Mac screen). It displays remaining quota percentages and the next reset time for ChatGPT/Codex, Claude, Antigravity, and Grok; clicking it opens two quota windows together (e.g., 5-hour and weekly). It also signals the state of background coding agents via light effects along the notch edge: fast motion for running tasks, orange for jobs awaiting approval, and green/red flashes for recent task success/failure. No accounts, servers, or telemetry; everything stays on your Mac, and the UI is in Turkish.

## Use cases
- Answering "which quota do I still have left?" at a glance in the notch when switching between Claude Code and Codex
- Tracking when 5-hour and weekly limits reset without switching back to terminals
- Spotting that a background agent is awaiting approval via the notch light without getting lost among windows
- Receiving macOS notifications when quota is about to run out or resets
- Using a virtual notch indicator at the top of the screen on Macs without a notch or on an external monitor
- Customizing your notch look with ten visual effects (aurora, etc.) and an optional Liquid Glass expanded panel

## Pros
- **Turkish UI and local team:** Turkish README, concise Turkish setup steps; few local alternatives exist for developers in Turkey.
- **Clean privacy design:** No accounts, backend, or telemetry; runs outside the App Sandbox yet requests neither screen recording nor Accessibility permissions; permissions are granted per provider, and memory is cleared upon revocation.
- **Quota + agent activity in one place:** While most competitors only show quotas, Glint also surfaces agents' running/approval/finished states via notch lighting, highlighting jobs awaiting approval in orange.
- **Low installation friction (DMG):** Installs via DMG drag-and-drop; no Xcode, Homebrew, or Apple Developer account needed. Building from source doesn't require a paid developer account either (local signing).
- **Solid test base:** 19 test files under `GlintCore` (`swift test -c release`); quota groups, timing, privacy, and notch placement are tested separately.
- **Honest data model:** Displays the percentage "remaining" rather than summing percentages across different accounts; prints a dash (-) if no fresh reading is available instead of making numbers up.

## Cons
- **Very new and solo-maintained:** Created on December 15, 2026; 4 commits, 1 contributor, 2 stars, 0 forks. v0.1.0 is the "initial public release"; bus factor of 1, long-term maintenance not yet proven.
- **Not notarized:** The Community DMG is ad-hoc signed; Gatekeeper (macOS's "unidentified developer" warning) appears on first launch, requiring an "Open Anyway" step. No Apple Developer ID signing or notarization.
- **Quota data depends on desktop caches:** Sources like the Claude Desktop cache, Codex helper, or Antigravity local service can be missing or stale; Glint cannot force a refresh, so readings sometimes stay as a dash. May break if provider versions change.
- **Building from source requires Xcode 26+:** A very recent Xcode is mandatory to build; on Macs with older Xcode installed, the DMG path is the only option.
- **No automation:** No CI (0 workflows), no auto-updates (Sparkle); updating requires re-downloading and installing the DMG.
- **Narrower scope than competitors:** 4 provider groups; no multi-account support (cannot monitor personal Max + work Team simultaneously), and providers like OpenCode/Cursor/Gemini are missing.
- **Name collision:** Other repos named "Glint" exist on GitHub (a Mac memory app, Dynamic Island, menu bar AI assistant), muddying search results.

## Repo health
- **Data as of 2026-12-22:** Stars: **4** · Forks: **1** · Open issues/PRs: **0** · Last commit: **2026-12-19** · Latest release: **v0.2.2** (2026-12-18) · Last push: 2026-12-19 · Archived: no
- Assessment (2026-12-22): **active** — opened on 2026-12-15, the repo reached v0.2.2 in 4 days (2026-12-18) and last committed 2026-12-19; a young single-developer project with low maturity.

## Best practices
- **Scenario:** Checking Claude + Codex quotas at a glance → **How to use:** Right-click the notch and open "Glint Ayarları" → "Servisler" to enable your desired providers individually, reviewing each provider's permission step; click "Yeniden tara" if you installed a provider app later. Compact view shows the lowest remaining percentage; click the notch to view both windows, press Esc to close.
- **Scenario:** Never missing a background agent stuck on approval → **How to use:** Connect the agent via "Görevler" → "Bağla", review and approve the suggested settings changes, and restart the agent session. Orange light = awaiting approval; pending approvals always take precedence over progress.
- **Scenario:** Early warning against quota surprises → **How to use:** Enable quota notifications under "Bildirimler" and grant macOS permissions; Glint checks eligible sources roughly every 5 minutes. Fresh data is required for reset notifications to fire (the clock simply elapsing is not enough).
- **Scenario:** First-launch warning → **How to use:** If the ad-hoc signed DMG is blocked by macOS, go to System Settings → Privacy & Security → "Open Anyway"; run the `shasum -a 256 -c` check from the README to verify download integrity.
- **Scenario:** Updating from source → **How to use:** Run `./script/build_and_run.sh --install` with Xcode 26+; remove the old copy first (installation halts if an existing copy is found), and clean up and reattach agent hooks via "Görevler → Bağlantıyı kaldır".

## Alternatives
- **NotchAgent** (MIT, Mac App Store + DMG) — Claude Code + Codex only; includes burn-rate estimation, hourly rhythm chart, and per-model health indicator. Lacks a Turkish UI and agent approval light.
- **notch-limits** (SwiftUI) — Simultaneous monitoring of multiple Claude/Codex accounts (personal Max + work Team), pace prediction ("hits limit at 16:20 at this rate"), and "best account right now" label. Covers Glint's multi-account gap.
- **QuotaBar** — 21 providers, notarized DMG, menu bar/notch/screen edge/desktop cards; widest coverage. Heavier, lacks Glint's minimalist local focus.
- **notchmeter** — 8 assistants (Claude, Codex, Cursor, Gemini, Antigravity, Copilot, Kimi, OpenCode), cost card, and actionable recommendations (switch model, wait, etc.).
- **codex-island** — Up to 2 providers chosen from Claude/Codex/Grok/Antigravity/Copilot; chart styles and annual usage history. The two-provider cap is narrower than Glint's 4.

## Verdict summary
- ✅ **Use it:** Worth trying if you want a Turkish UI, local privacy, and an agent approval light in the notch; the Claude/Codex/Antigravity/Grok quartet is enough; and you're okay with the initial launch warning step.
- ❌ **Skip it:** Hold off if you expect a notarized stable release, multi-account tracking, 8+ provider support, or auto-updates; or if you can't rely on cache freshness for quota data.
