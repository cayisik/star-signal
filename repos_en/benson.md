# Benson — A voice assistant that operates apps on your screen

**Repo:** https://github.com/kenveroworks/benson · **Language:** C#, Swift · **License:** MIT

## What does it do?
Benson is a voice desktop assistant that sees your screen and clicks, types and scrolls for you. It runs on macOS, Windows and Linux and is presented as an open-source alternative to OpenAI's Skydive. You say "Benson" and what you want, and it can start opening the app before you finish the sentence. Instead of a subscription you use your own API key: OpenRouter, Anthropic or OpenAI. Signing in with a ChatGPT Plus/Pro account is available in beta.

Work is divided into free and paid steps. Opening apps, scrolling, dictation and undo can happen on the computer, while tasks that need screen understanding go to a chosen model. After "Benson" it listens until unused for five minutes. Reduce this to one minute or speak only through a keyboard shortcut.

## Use cases
- Get things done by voice in the calendar, browser, email and settings.
- Point at something on screen and ask "what is this?".
- Have it watch a window, as in "tell me when the download is done".
- Show a repeated job once and save it as a skill.
- Open the same apps every weekday morning.
- Let Claude Code or Codex use the computer through MCP.
- Have buttons in a new program explained by drawing on screen.

## Pros
- **Speech is recognized on your computer by default;** only the Hybrid option sends unclear parts to the cloud.
- **It asks first:** before deleting files, paying or sending a message.
- **Easy to stop:** Esc twice or "stop" halts it, moving the mouse pauses it, "undo that" reverses the last step.
- **Cost control:** opening apps, scrolling, dictation and undo are free, and it asks before going over a daily limit.
- **Three platforms:** macOS 14+, Windows 10/11 and Linux.
- **MIT licensed,** with signed updates.
- **Background work is separate:** ask it to search in the background and a small second browser works in a corner while you continue.
- **Mini apps are isolated:** a small Mac calculator opens in its own window without file or internet access.

## Cons
- **Screenshots leave the machine:** the AI provider whose key you add receives them. Passwords and card numbers are masked, but masking may not catch every private detail.
- **Starting early cuts both ways:** it acts before the sentence ends, so your correction may come too late.
- **Platforms are not equal:** image generation and mini apps are Mac only. On Linux, Wayland is experimental and window watching works only on X11.
- **Apple silicon is required on Mac;** Intel Macs are not supported.
- **Voice problem on new macOS:** voice input is reported not to work on macOS 27.4, and the item is open ([#35](https://github.com/kenveroworks/benson/issues/35)).
- **A DeepSeek key cannot be used directly:** you have to go through OpenRouter ([#39](https://github.com/kenveroworks/benson/issues/39)).
- **The comparison table is the maker's own:** speed and cost claims have not been measured independently.
- **Long listening may catch another voice:** even with local speech, a guest or TV can look like a command. Shorten the five-minute default.
- **A scheduled job may meet the wrong screen:** updates or a locked display can break the steps a morning skill expects.

## Repo health
- **Data as of 2026-12-30:** Stars: **416** · Forks: **68** · Open issues/PRs: **5** · Last commit: [2026-12-30](https://github.com/kenveroworks/benson/commit/3f585135ae638dbb39ac3dd89c3155b7231148d6) · Latest release: [v2.0.0](https://github.com/kenveroworks/benson/releases/tag/v2.0.0) (2026-12-30) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/kenveroworks/benson)
- Assessment (2026-12-30): **very active, very young** — opened on December 16, 2026 and reached 2.0.0 in two weeks. The README and open items were reviewed; the app was not installed and tried. Test your shortcuts again after a major version change.

## Best practices
- **Scenario:** First use → **How to use:** Try dictation, "stop" and "undo that" in an empty document; do not move to real work before you know how to stop it.
- **Scenario:** Email → **How to use:** Tell it to stop at the draft, then check the recipient and text and send it yourself.
- **Scenario:** Private screens → **How to use:** Do not use it with banking, health or customer data open; do not rely on masking when sending screenshots.
- **Scenario:** Cost → **How to use:** Keep the daily limit low, use it for a week and compare with the actual spending in the provider's dashboard.
- **Scenario:** Repeated work → **How to use:** Show it once, save it as a skill, and run it by hand a few times before scheduling it.
- **Scenario:** Watching task → **How to use:** Separate "tell me when it is done" from "close the window". Ask only for notice until it catches three right moments, then add an action.
- **Scenario:** Recording a skill → **How to use:** Fix window size and account before recording. Try another position afterward; teach it again if it only clicks one location.
- **Scenario:** Agent connection → **How to use:** Do not disable Benson approval when joining Claude Code or Codex through MCP. Use another account with only the test app open.

## Alternatives

- **[airglide](https://star-signal.winternai.workers.dev/en/repos/airglide/)** — A desktop assistant that controls apps by voice or text.
- **[hover](https://star-signal.winternai.workers.dev/en/repos/hover/)** — a floating bar for controlling desktop apps by voice or text.
- **[opensky](https://star-signal.winternai.workers.dev/en/repos/opensky/)** — A voice and text assistant for controlling desktop apps.
- **[freefall](https://star-signal.winternai.workers.dev/en/repos/freefall/)** — A voice agent that acts on your desktop using screen context.
- **[opendive](https://star-signal.winternai.workers.dev/en/repos/opendive/)** — A desktop agent that works across apps by voice or text.

## Verdict summary
- ✅ **Use:** If you want everyday desktop work done by voice, with your own API key and your approval on critical steps.
- ❌ **Skip:** If screenshots must never reach any provider, you use an Intel Mac, or every action must wait until the command is finished.
