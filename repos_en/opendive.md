# OpenDive — A desktop agent that works across apps by voice or text

**Repo:** https://github.com/elreco/opendive · **Language:** JavaScript · **License:** MIT

## What does it do?
OpenDive is a desktop assistant that carries out spoken or typed tasks on your computer. It can open windows, point out buttons and use the mouse and keyboard. Choices include a Codex subscription, Gemini Live, or local Ollama with Whisper. Some short commands work without an account.

## Use cases
- Learn a program on screen.
- Open folders or apps by voice.
- Give repeated computer work to an agent.
- Label screen items for accessibility.

## Pros
- **You choose the control level:** Dry run only shows a plan, Guide directs you, and Drive does the task.
- **Three major systems:** x64 and ARM packages cover Windows, macOS and Linux.
- **A local option:** Ollama with Whisper is meant for use without the cloud.
- **Try it without an account:** commands such as `label Hello` and `open downloads` are ready.

## Cons
- **Your screen may be shared:** GPT-Live continuously sends the main screen and is billed separately; close private windows.
- **Reliability reports have built up:** #49, #56, #59, #60 and #61 are open.
- **The Windows package is unsigned;** the Mac package has only an ad hoc signature, so warnings may appear.
- **A wrong click has real effects:** messages, deletion and payments need supervision.
- **A local model may be weaker;** test whether a small model reads the screen correctly.

## Repo health
- **Data as of 2026-12-30:** Stars: **200** · Forks: **34** · Open issues/PRs: **10** · Last commit: [2026-12-27](https://github.com/elreco/opendive/commit/63f31dd4fd2294032f674ec6a7571be94bb77a02) · Latest release: [v1.11.24](https://github.com/elreco/opendive/releases/tag/v1.11.24) (2026-12-27) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/elreco/opendive)
- Assessment (2026-12-30): **active** — v1.11.24 is available and changes quickly. The documentation and items were reviewed; it was not given control of a computer.

## Best practices
- **Scenario:** First use → **How to use:** Read the plan in Dry run, then try a reversible task such as `open downloads`.
- **Scenario:** Screen privacy → **How to use:** Close password, chat and customer windows before live mode.
- **Scenario:** Important action → **How to use:** Choose Guide instead of Drive and press send or delete yourself.

## Alternatives
- **cua** — If the agent should run in a separate environment instead of your computer.
- **ui-harness** — If you want to connect Mac and Chrome to your agent through MCP.
- **Playwright** — If you only repeat fixed web steps.

## Verdict summary
- ✅ **Use:** If you want to try a voice computer assistant, starting with Dry run and low-risk tasks.
- ❌ **Skip:** If you cannot send your screen to the cloud or watch each click.
