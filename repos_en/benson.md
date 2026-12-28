# Benson — A voice assistant that operates apps on your screen

**Repo:** https://github.com/kenveroworks/benson · **Language:** Swift · **License:** MIT

## What does it do?
Benson interprets on-screen elements to click, scroll and type. It can launch the first app while you are still describing the task.

## Use cases
- Open a calendar.
- Ask what a setting does.
- Dictate an email reply.
- Get notified when an on-screen job finishes.

## Pros
- Defaults to local speech recognition.
- Basic commands consume no model credits.
- Can draw guidance on screen.
- Ships for macOS, Windows and Linux.

## Cons
- A model provider may receive screenshots.
- Masking may miss private details.
- Early actions can precede a spoken correction.
- Provider usage can incur fees.

## Repo health
- Last commit: [2026-12-27](https://github.com/kenveroworks/benson/commit/be447fecfbcec51b4668223d851f4966e7f483f7) · Stars: **338** · Forks: 56 · Open issues/PRs: 9 · Latest release: [v1.1.2](https://github.com/kenveroworks/benson/releases/tag/v1.1.2) (2026-12-27)
- Assessment (2026-12-28): active. Retest common commands after upgrades.

## Best practices
- **Scenario:** First run → **How to use:** Test dictation and “undo that” in a blank document.
- **Scenario:** New app → **How to use:** Ask it to point out the target before clicking.
- **Scenario:** Email → **How to use:** Stop at the draft and check the recipient yourself.

## Alternatives
- **Voice Control** — for fixed Mac voice commands.
- **OpenHoot** — for Mac dictation alone.

## Verdict summary
- ✅ **Use:** If you want voice control with visual walkthroughs.
- ❌ **Skip:** If every action must wait until you finish speaking.
