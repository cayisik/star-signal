# stardive — an experimental voice agent for iPhone apps

**Repo:** https://github.com/DanielOu1208/stardive · **Language:** Swift · **License:** Apache-2.0

## What does it do?
Stardive combines speech with screen context to tap, type and swipe across apps. Control runs on the phone, but the action model receives a screenshot, visible text and the transcript.

## Use cases
- Try a calculation in Calculator.
- Scroll a long page by voice.
- Draft text in a test account.
- Compare how reliably two models locate the same button.

## Pros
- Dynamic Island shows the recognized command.
- Stop bypasses the action model.
- Speech and action models are selectable independently.
- Provider keys stay in the iPhone Keychain.

## Cons
- Requires iOS 27 and two signed apps.
- The runner needs a manual restart after a reboot.
- The speech provider may receive audio.
- The three-second cancellation window depends on risk detection.

## Repo health
- **Data as of 2026-12-28:** Stars: **935** · Forks: **154** · Open issues/PRs: **3** · Last commit: [2026-12-18](https://github.com/DanielOu1208/stardive/commit/9b6167355567ea8e61b223c3ab4e98c788dea256) · Latest release: [v0.1.0-beta.2](https://github.com/DanielOu1208/stardive/releases/tag/v0.1.0-beta.2) (2026-12-18) · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/DanielOu1208/stardive)
- Assessment (2026-12-28): Active beta. Unsupervised taps can have serious consequences.

## Best practices
- **Scenario:** First run → **How to use:** Ask for five times five and watch the key sequence.
- **Scenario:** Privacy → **How to use:** Hide notification previews on the test phone.
- **Scenario:** Interruption → **How to use:** Practice stopping a scroll by voice on a long page.

## Alternatives
- **Apple Voice Control** — For explicit screen commands.
- **Shortcuts** — For a fixed sequence of actions.

## Verdict summary
- ✅ **Use:** If you can supervise voice control on a test phone.
- ❌ **Skip:** If screen content must stay off external models.
