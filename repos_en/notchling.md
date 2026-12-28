# notchling — Mac desktop assistant that tracks coding sessions above your workspace

**Repo:** https://github.com/Souravdey777/notchling · **Language:** TypeScript · **License:** MIT

## What does it do?
Bob shows a card for each session at the top of the screen. It receives Claude Code events through hooks and spots tools like Codex and Cursor by scanning processes.

## Use cases
- Find a Claude Code session waiting for input.
- Dictate a draft at the cursor.

## Pros
- Completed jobs remain visible until you open their cards.
- Speech transcription runs on the Mac. A local model can clean up text.

## Cons
- Only macOS is supported. Process detection lacks the event detail of Claude hooks.
- With a cloud model, content may be sent to the provider.

## Repo health
- **Data as of 2026-12-28:** Stars: **344** · Forks: **49** · Open issues/PRs: **14** · Last commit: [2026-12-23](https://github.com/Souravdey777/notchling/commit/94881c9a91fe7d7bb807072d91ac439b30f4a263) · Latest release: [v0.0.5](https://github.com/Souravdey777/notchling/releases/tag/v0.0.5) (2026-12-23) · Last push: 2026-12-25 · Archived: no · [GitHub](https://github.com/Souravdey777/notchling)
- Assessment (2026-12-28): v0.0.5 is early. Recent work covers tests and Swift builds.

## Best practices
- **Scenario:** Focus → **How to use:** Disable distracting notices in Nudges and alerts.
- **Scenario:** Local dictation → **How to use:** Select Ollama for cleanup and try it in a blank document first.

## Alternatives
- **macOS Dictation** — for voice typing alone.
- **Hammerspoon** — for custom desktop automation.

## Verdict summary
- ✅ **Use:** If you monitor several coding sessions on a Mac.
- ❌ **Skip:** If you need equally detailed events from every agent.
