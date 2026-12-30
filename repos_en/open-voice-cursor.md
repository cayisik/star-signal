# open-voice-cursor — voice control for the Mac mouse and keyboard

**Repo:** https://github.com/voice-cursor/open-voice-cursor · **Language:** Swift · **License:** MIT

## What does it do?
Open Voice Cursor is a menu bar app that operates your Mac by voice or text. While you speak, it looks at a screenshot, then clicks, types, drags and scrolls. Apps need no plug-ins. You can also ask what Claude Code, Codex and Orca sessions are doing and give them new work. It uses your own API key or a local model.

## Use cases
- Dictate a draft into a document.
- Have a long page scrolled and summarized.
- Move between apps hands-free.
- Hear what coding agents are doing.

## Pros
- **It tries every app:** it uses the screen, mouse and keyboard directly.
- **No middle server:** no account or telemetry; requests go to your chosen provider.
- **A record of actions:** it shows the image, commands and estimated cost.
- **Easy to stop:** Esc pauses it and you can correct it by voice; the license is MIT.

## Cons
- **It does not ask before sending or deleting:** approval was deliberately removed; bringing it back as an option is discussed in [#15](https://github.com/voice-cursor/open-voice-cursor/issues/15).
- **It starts before the sentence ends:** a misunderstood opening could become an irreversible action.
- **Most models are experimental:** relying on any beyond OpenAI and Anthropic is discouraged, and local models managed only simple jobs.
- **Screenshots go to the provider;** check your chosen speech service separately.
- **Apple silicon and macOS 14+ only.** Turkish is not listed among voice languages.

## Repo health
- **Data as of 2026-12-30:** Stars: **523** · Forks: **17** · Open issues/PRs: **8** · Last commit: [2026-12-29](https://github.com/voice-cursor/open-voice-cursor/commit/79c28af33db205e584459e06ebed0f4e22886169) · Latest release: [v0.3.0](https://github.com/voice-cursor/open-voice-cursor/releases/tag/v0.3.0) (2026-12-29) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/voice-cursor/open-voice-cursor)
- Assessment (2026-12-30): **active** — opened on December 17, 2026, with 0.3.0 released. The documentation and items were reviewed; the app was not installed.

## Best practices
- **Scenario:** First try → **How to use:** Dictate one sentence into an empty TextEdit document and practice stopping with Esc.
- **Scenario:** Email → **How to use:** Do not leave the mail app open; have it write in a separate draft and send it yourself.
- **Scenario:** Cost → **How to use:** Compare the estimate in Tasks with real spending in the provider's dashboard.

## Alternatives
- **benson** — If you want approval before risky actions.
- **opensky** — If you want a fully local option and approval for each click.
- **macOS Voice Control** — If predictable commands without AI are enough.

## Verdict summary
- ✅ **Use:** If you want to try fast voice control of a Mac on harmless tasks while watching it.
- ❌ **Skip:** If you need mandatory approval for email, payment or deletion, or screenshots cannot leave the device.
