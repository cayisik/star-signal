# open-voice-cursor — voice control for the Mac mouse and keyboard

**Repo:** https://github.com/voice-cursor/open-voice-cursor · **Language:** Swift · **License:** MIT

## What does it do?
Hold Right Command and describe a task. The menu bar app uses a screenshot to locate a target, then clicks, types or scrolls.

## Use cases
- Draft text in TextEdit.
- Have the agent scroll through a long page and summarize it.

## Pros
- Target apps need no plugins.
- You can also type instructions.

## Cons
- Screen Recording and Accessibility permissions are required. Clicks can miss their target.
- Screenshots and instructions go to the selected provider. Audio goes to OpenAI even with Claude selected. API charges may apply.

## Repo health
- **Data as of 2026-12-28:** Stars: **519** · Forks: **16** · Open issues/PRs: **6** · Last commit: [2026-12-28](https://github.com/voice-cursor/open-voice-cursor/commit/c975de4985af9810ecf1bc59b849c467c4356731) · Latest release: [v0.2.0](https://github.com/voice-cursor/open-voice-cursor/releases/tag/v0.2.0) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/voice-cursor/open-voice-cursor)
- Assessment (2026-12-28): Development continues after the initial release. Close sensitive windows before testing.

## Best practices
- **Scenario:** First run → **How to use:** Dictate a short sentence into a blank document.
- **Scenario:** Privacy → **How to use:** Prepare a separate desktop with sample data.
- **Scenario:** Drafts → **How to use:** Send the message yourself after review.

## Alternatives
- **macOS Voice Control** — for built-in commands.
- **macOS Dictation** — for text entry alone.

## Verdict summary
- ✅ **Use:** If you want to steer Mac apps by voice and can supervise actions.
- ❌ **Skip:** If screenshots must stay on the device.
