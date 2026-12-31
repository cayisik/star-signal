# OpenDive — A desktop agent that works across apps by voice or text

**Repo:** https://github.com/elreco/opendive · **Language:** JavaScript · **License:** MIT

## What does it do?
OpenDive is a desktop assistant that carries out spoken or typed tasks on your computer. It can open windows, point out buttons and use the mouse and keyboard. Choices include a Codex subscription, Gemini Live, or local Ollama with Whisper. Some short commands work without an account.

The four modes matter. Dry run writes a plan without touching. Guide shows which button to press. Background aims at one chosen window, while Drive truly uses the foreground desktop. Moving through them in order shows early whether an agent selected the wrong app.

A demo turns Google Sheets numbers into an Excalidraw flowchart. Notes say both sites were already open and pauses were shortened. That detail is useful: success is possible, but video length does not include your own sign-in and setup.

## Use cases
- Learn a program on screen.
- Open folders or apps by voice.
- Give repeated computer work to an agent.
- Label screen items for accessibility.
- Explain a menu to an older user by pointing only.
- Compare 2B and 4B local models on the same buttons.
- Give a coding agent screenshots and clicks with separate approvals.

## Pros
- **You choose the control level:** Dry run only shows a plan, Guide directs you, and Drive does the task.
- **Three major systems:** x64 and ARM packages cover Windows, macOS and Linux.
- **A local option:** Ollama with Whisper is meant for use without the cloud.
- **Try it without an account:** commands such as `label Hello` and `open downloads` are ready.
- **Connections explain cost:** a Codex plan uses its quota, while GPT-Live needs another paid key.
- **There are keyless tests:** study a moving target and broken Save button before paying for a model.
- **MCP approval is separate:** each picture and action asks permission; connecting once is not unlimited access.
- **Guides cover many languages:** setup may be clear even when the interface has fewer choices.

## Cons
- **Your screen may be shared:** GPT-Live continuously sends the main screen and is billed separately; close private windows.
- **Reliability reports have built up:** #49, #56, #59, #60 and #61 are open.
- **The Windows package is unsigned;** the Mac package has only an ad hoc signature, so warnings may appear.
- **A wrong click has real effects:** messages, deletion and payments need supervision.
- **A local model may be weaker;** test whether a small model reads the screen correctly.
- **Reordered lists can confuse work:** "this" may refer to another email or file after a move; #56 and #59 aim to check this.
- **Linux displays may differ:** recovery after canceling GNOME Wayland sharing needs more tests (#49).
- **Store versions may lag:** Microsoft Store and GitHub update separately, so check where a security fix arrived.

## Repo health
- **Data as of 2026-12-30:** Stars: **200** · Forks: **34** · Open issues/PRs: **10** · Last commit: [2026-12-27](https://github.com/elreco/opendive/commit/63f31dd4fd2294032f674ec6a7571be94bb77a02) · Latest release: [v1.11.24](https://github.com/elreco/opendive/releases/tag/v1.11.24) (2026-12-27) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/elreco/opendive)
- Assessment (2026-12-30): **active** — v1.11.24 is available and changes quickly. The documentation and items were reviewed; it was not given control of a computer.

## Best practices
- **Scenario:** First use → **How to use:** Read the plan in Dry run, then try a reversible task such as `open downloads`.
- **Scenario:** Screen privacy → **How to use:** Close password, chat and customer windows before live mode.
- **Scenario:** Important action → **How to use:** Choose Guide instead of Drive and press send or delete yourself.
- **Scenario:** First day → **How to use:** Find one file through Dry run, Guide and Drive. Stop if all three do not select the same window.
- **Scenario:** Account choice → **How to use:** Track Codex quota and GPT-Live spending separately. Begin live video only when microphone and screen are needed.
- **Scenario:** Sorted list → **How to use:** Name the file instead of asking for the third item. Check that it reads the name again after sorting.
- **Scenario:** Finished check → **How to use:** Pressing Save is not enough. Reopen the file or see the new server record before calling it done.
- **Scenario:** MCP → **How to use:** Allow only screenshots in the first week. Read each target window before approving clicks.
- **Scenario:** Download → **How to use:** Compare the GitHub hash, name and source. Do not turn off all Windows protection to hide a warning.

## Alternatives

- **[airglide](https://star-signal.winternai.workers.dev/en/repos/airglide/)** — A desktop assistant that controls apps by voice or text.
- **[freefall](https://star-signal.winternai.workers.dev/en/repos/freefall/)** — A voice agent that acts on your desktop using screen context.
- **[benson](https://star-signal.winternai.workers.dev/en/repos/benson/)** — A voice assistant that operates apps on your screen.
- **[opensky](https://star-signal.winternai.workers.dev/en/repos/opensky/)** — A voice and text assistant for controlling desktop apps.

## Verdict summary
- ✅ **Use:** If you want to try a voice computer assistant, starting with Dry run and low-risk tasks.
- ❌ **Skip:** If you cannot send your screen to the cloud or watch each click.
