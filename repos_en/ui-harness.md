# ui-harness — MCP control of Chrome and native Mac apps

**Repo:** https://github.com/browser-use/ui-harness · **Language:** Go · **License:** MIT

## What does it do?
ui-harness is an MCP server that lets an agent use Mac apps and your open Chrome session. It finds buttons through accessibility data and screenshots. It is the successor to browser-harness, rewritten in Go, and connects to Claude Code, Codex and Cursor.

In Chrome the tool uses a debugging connection to read tabs, page text and screenshots. For Mac apps, a separately built program called UI Harness Mac Tools takes over. It needs Accessibility and Screen Recording. These may expose more than the one window you chose.

You can join both areas in one job. An agent may open a Chrome draft, use the Mac emoji window and leave the post unsent. That is its strength and its risk: keys sent to a wrong window can act in a real app.

browser-harness covered only a browser; this version adds the desktop. One documented example types an X draft one key at a time, opens the emoji window and clearly says not to post. Good requests likewise name what must not happen. "Prepare a draft" may not say clearly enough where an agent stops.

## Use cases
- Fill in a test form in Chrome.
- Move data from a web page to Notes.
- Test your Mac app like a user.
- Leave a social post as a draft.
- Check video controls and console errors on a staging page.
- Test an editor by typing one key at a time.
- Do interface work on a remote Mac Mini.

## Pros
- **Browser and desktop together:** work can continue without changing tools.
- **Uses your signed-in Chrome:** you do not need to create the session again.
- **Real keyboard input:** it aims to work with shortcuts and secure fields.
- **An open MCP tool:** it is not tied to one agent and uses MIT.
- **Background tabs can be read:** docs describe page details and screenshots without bringing another tab forward.
- **A password need not enter the model:** a local client can supply hidden paste, though the signed-in screen remains accessible.
- **Site notes are included:** navigation files may save an agent from searching for every button.
- **Permissions can be checked:** `computer_permissions` shows whether the Mac side is ready before work.

## Cons
- **Its access is very broad:** the agent can reach signed-in accounts, Apple Passwords windows and passkey approval.
- **It moves your mouse:** the real pointer jumps when the agent clicks ([#12](https://github.com/browser-use/ui-harness/issues/12)).
- **Desktop support is Mac-only;** you must build a helper app separately.
- **Remote debugging is enabled in the browser:** turn that access off afterward.
- **Version details can mislead:** after `go install`, `--version` may only show `dev` (#20).
- **Site notes grow old:** a stored route may not match today's payment or sign-in screen and could lead to a wrong click.
- **Setup has many parts:** Go program, MCP settings, skill, Mac helper and Chrome permission must all be ready.
- **Page text may guide an agent:** a hostile site can disguise commands and put open accounts at risk.

## Repo health
- **Data as of 2026-12-30:** Stars: **124** · Forks: **6** · Open issues/PRs: **5** · Last commit: [2026-12-16](https://github.com/browser-use/ui-harness/commit/fcb0b1820c876b264834bea36d5fb8b81c240ece) · Latest release: [v0.1.1](https://github.com/browser-use/ui-harness/releases/tag/v0.1.1) (2026-12-16) · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/browser-use/ui-harness)
- Assessment (2026-12-30): **quiet** — v0.1.1 is available, last changed on December 16, 2026. The documentation and items were reviewed; no agent was connected to a Mac.

## Best practices
- **Scenario:** Safe trial → **How to use:** Use a separate macOS account and Chrome profile without personal sign-ins.
- **Scenario:** Form test → **How to use:** Stop the agent before submit and read every field yourself.
- **Scenario:** Working on the same Mac → **How to use:** Avoid using it while the agent works until the pointer fix arrives.
- **Scenario:** Setup → **How to use:** Connect Chrome alone and try `browser_page_info`. Do not give Mac permissions if desktop work is not needed.
- **Scenario:** Permission check → **How to use:** Read `computer_permissions`, then type one word in empty TextEdit. Do not begin with a password app.
- **Scenario:** Clear request → **How to use:** Name allowed sites and apps, what must not be sent and when to stop.
- **Scenario:** Accounts → **How to use:** Keep bank, mail and admin sessions out of the test profile. An open tab may become an unwanted source.
- **Scenario:** Repeated work → **How to use:** Turn a working path into a Playwright test. Looking at the screen every day costs more and varies.
- **Scenario:** Closing → **How to use:** Remove Chrome remote debugging permission, quit the helper and review Mac permissions.
- **Scenario:** Tabs → **How to use:** Ask for a separate tab with a name such as `task`. Tell the agent to stay there, away from pages you are reading or forms you are filling.
- **Scenario:** Version note → **How to use:** If `--version` only says `dev`, record install date and repo version. This helps find an older working setup after a new fault.
- **Scenario:** Helper app → **How to use:** Read `desktop/macos/build.sh` before building. Check that the name in Mac permissions is the program you made.

## Alternatives

- **[DeskDive](https://star-signal.winternai.workers.dev/en/repos/DeskDive/)** — A Rust tool giving agents access to the screen, mouse and keyboard.
- **[playwright-cli](https://star-signal.winternai.workers.dev/en/repos/playwright-cli/)** — Playwright browser control CLI for coding agents.
- **[playwright-mcp](https://star-signal.winternai.workers.dev/en/repos/playwright-mcp/)** — Playwright browser automation over MCP.

## Verdict summary
- ✅ **Use:** If you will supervise work across Chrome and native apps in a separate Mac account.
- ❌ **Skip:** If an agent must never approach personal accounts or password windows.
