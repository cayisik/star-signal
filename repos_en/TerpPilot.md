# TerpPilot — a voice assistant for controlling Windows apps

**Repo:** https://github.com/OnlyTerp/TerpPilot · **Language:** Python · **License:** Apache-2.0

## What does it do?
TerpPilot finds buttons in open windows and acts on spoken instructions. It handles short commands like switching tabs directly and calls your chosen model for longer tasks.

## Use cases
- Scroll a web page by voice.
- Dictate a reply into a text field.
- Draw a process diagram on screen.
- Hand a task to another AI agent.

## Pros
- Basic commands work without a language model.
- You can select buttons by number.
- Background actions leave the mouse available.
- Speech and model inference can run on the same PC.

## Cons
- Cloud models may receive window text and screenshots.
- Live voice sends audio to OpenAI.
- A local model may need about 17 GB of extra storage.
- The Mac app requires Apple silicon and macOS 26. Linux support is in preview.

## Repo health
- **Data as of 2026-12-28:** Stars: **676** · Forks: **87** · Open issues/PRs: **44** · Last commit: [2026-12-27](https://github.com/OnlyTerp/TerpPilot/commit/da3e47eb65b6bf54cdc3326c7e1ecb0a572d3282) · Latest release: [v0.4.22](https://github.com/OnlyTerp/TerpPilot/releases/tag/v0.4.22) (2026-12-25) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/OnlyTerp/TerpPilot)
- Assessment (2026-12-27): active. Windows 11 has the most test coverage.

## Best practices
- **Scenario:** Unlabeled button → **How to use:** Say “Show numbers” and read out the target number.
- **Scenario:** Dictation → **How to use:** Click in a draft and hold Ctrl+Alt+D.
- **Scenario:** Private document → **How to use:** Select local speech and a local model and disable live voice.

## Alternatives
- **Windows Voice Access** — for basic Windows control.
- **Talon** — for building a custom voice vocabulary.

## Verdict summary
- ✅ **Use:** If you want dictation and app control together on Windows.
- ❌ **Skip:** If you need mature Linux support or automation with identical results on every run.
