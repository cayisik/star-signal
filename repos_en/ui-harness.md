# ui-harness — MCP control of Chrome and native Mac apps

**Repo:** https://github.com/browser-use/ui-harness · **Language:** Go · **License:** MIT

## What does it do?
ui-harness is an MCP server that lets an agent use Mac apps and your open Chrome session. It finds buttons through accessibility data and screenshots. It is the successor to browser-harness, rewritten in Go, and connects to Claude Code, Codex and Cursor.

## Use cases
- Fill in a test form in Chrome.
- Move data from a web page to Notes.
- Test your Mac app like a user.
- Leave a social post as a draft.

## Pros
- **Browser and desktop together:** work can continue without changing tools.
- **Uses your signed-in Chrome:** you do not need to create the session again.
- **Real keyboard input:** it aims to work with shortcuts and secure fields.
- **An open MCP tool:** it is not tied to one agent and uses MIT.

## Cons
- **Its access is very broad:** the agent can reach signed-in accounts, Apple Passwords windows and passkey approval.
- **It moves your mouse:** the real pointer jumps when the agent clicks ([#12](https://github.com/browser-use/ui-harness/issues/12)).
- **Desktop support is Mac-only;** you must build a helper app separately.
- **Remote debugging is enabled in the browser:** turn that access off afterward.
- **Version details can mislead:** after `go install`, `--version` may only show `dev` (#20).

## Repo health
- **Data as of 2026-12-30:** Stars: **124** · Forks: **6** · Open issues/PRs: **5** · Last commit: [2026-12-16](https://github.com/browser-use/ui-harness/commit/fcb0b1820c876b264834bea36d5fb8b81c240ece) · Latest release: [v0.1.1](https://github.com/browser-use/ui-harness/releases/tag/v0.1.1) (2026-12-16) · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/browser-use/ui-harness)
- Assessment (2026-12-30): **quiet** — v0.1.1 is available, last changed on December 16, 2026. The documentation and items were reviewed; no agent was connected to a Mac.

## Best practices
- **Scenario:** Safe trial → **How to use:** Use a separate macOS account and Chrome profile without personal sign-ins.
- **Scenario:** Form test → **How to use:** Stop the agent before submit and read every field yourself.
- **Scenario:** Working on the same Mac → **How to use:** Avoid using it while the agent works until the pointer fix arrives.

## Alternatives
- **Playwright** — If you need repeatable, reviewable tests on web pages only.
- **cua** — If you want the agent in an environment apart from your Mac.
- **Apple Shortcuts** — If you have small Mac tasks with fixed steps.

## Verdict summary
- ✅ **Use:** If you will supervise work across Chrome and native apps in a separate Mac account.
- ❌ **Skip:** If an agent must never approach personal accounts or password windows.
