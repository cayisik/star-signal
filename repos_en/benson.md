# Benson — A voice assistant that operates apps on your screen

**Repo:** https://github.com/kenveroworks/benson · **Language:** C#, Swift · **License:** MIT

## What does it do?
Benson is a voice desktop assistant that sees your screen and clicks, types and scrolls for you. It runs on macOS, Windows and Linux and is presented as an open-source alternative to OpenAI's Skydive. You say "Benson" and what you want, and it can start opening the app before you finish the sentence. Instead of a subscription you use your own API key: OpenRouter, Anthropic or OpenAI. Signing in with a ChatGPT Plus/Pro account is available in beta.

## Use cases
- Get things done by voice in the calendar, browser, email and settings.
- Point at something on screen and ask "what is this?".
- Have it watch a window, as in "tell me when the download is done".
- Show a repeated job once and save it as a skill.
- Open the same apps every weekday morning.
- Let Claude Code or Codex use the computer through MCP.

## Pros
- **Speech is recognized on your computer by default;** only the Hybrid option sends unclear parts to the cloud.
- **It asks first:** before deleting files, paying or sending a message.
- **Easy to stop:** Esc twice or "stop" halts it, moving the mouse pauses it, "undo that" reverses the last step.
- **Cost control:** opening apps, scrolling, dictation and undo are free, and it asks before going over a daily limit.
- **Three platforms:** macOS 14+, Windows 10/11 and Linux.
- **MIT licensed,** with signed updates.

## Cons
- **Screenshots leave the machine:** the AI provider whose key you add receives them. Passwords and card numbers are masked, but masking may not catch every private detail.
- **Starting early cuts both ways:** it acts before the sentence ends, so your correction may come too late.
- **Platforms are not equal:** image generation and mini apps are Mac only. On Linux, Wayland is experimental and window watching works only on X11.
- **Apple silicon is required on Mac;** Intel Macs are not supported.
- **Voice problem on new macOS:** voice input is reported not to work on macOS 27.4, and the item is open ([#35](https://github.com/kenveroworks/benson/issues/35)).
- **A DeepSeek key cannot be used directly:** you have to go through OpenRouter ([#39](https://github.com/kenveroworks/benson/issues/39)).
- **The comparison table is the maker's own:** speed and cost claims have not been measured independently.

## Repo health
- **Data as of 2026-12-30:** Stars: **416** · Forks: **68** · Open issues/PRs: **5** · Last commit: [2026-12-30](https://github.com/kenveroworks/benson/commit/3f585135ae638dbb39ac3dd89c3155b7231148d6) · Latest release: [v2.0.0](https://github.com/kenveroworks/benson/releases/tag/v2.0.0) (2026-12-30) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/kenveroworks/benson)
- Assessment (2026-12-30): **very active, very young** — opened on December 16, 2026 and reached 2.0.0 in two weeks. The README and open items were reviewed; the app was not installed and tried. Test your shortcuts again after a major version change.

## Best practices
- **Scenario:** First use → **How to use:** Try dictation, "stop" and "undo that" in an empty document; do not move to real work before you know how to stop it.
- **Scenario:** Email → **How to use:** Tell it to stop at the draft, then check the recipient and text and send it yourself.
- **Scenario:** Private screens → **How to use:** Do not use it with banking, health or customer data open; do not rely on masking when sending screenshots.
- **Scenario:** Cost → **How to use:** Keep the daily limit low, use it for a week and compare with the actual spending in the provider's dashboard.
- **Scenario:** Repeated work → **How to use:** Show it once, save it as a skill, and run it by hand a few times before scheduling it.

## Alternatives
- **OpenHoot** — If you only need dictation on a Mac.
- **Voice Control** — If fixed voice commands on a Mac without AI are enough.
- **Skydive** — If fast visual work such as games and 3D is your main use and you have ChatGPT Pro or Business Premium.

## Verdict summary
- ✅ **Use:** If you want everyday desktop work done by voice, with your own API key and your approval on critical steps.
- ❌ **Skip:** If screenshots must never reach any provider, you use an Intel Mac, or every action must wait until the command is finished.
