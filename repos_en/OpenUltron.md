# OpenUltron — Voice assistance and screen control for Windows and Android

**Repo:** https://github.com/codeWithNitish01/OpenUltron · **Language:** Python · **License:** Apache-2.0

## What does it do?
OpenUltron answers spoken questions. In Pilot mode it can enter calculations using a PC mouse or a phone touchscreen.

## Use cases
- Set reminders hands-free.
- Try navigating an app by voice.

## Pros
- Local options include Ollama on Windows and Gemma on Android.
- Pilot can request confirmation for sensitive steps.

## Cons
- Screen control can hit the wrong button.
- Offline speech recognition alone cannot keep requests local when using a cloud model.

## Repo health
- Last commit: [2026-12-27](https://github.com/codeWithNitish01/OpenUltron/commit/f12c11e88ab3e01795600067a89ef9bc11c7724f) · Stars: **5389** · Forks: 847 · Open issues/PRs: 147 · Latest release: [android-v1.0.7-test](https://github.com/codeWithNitish01/OpenUltron/releases/tag/android-v1.0.7-test) (2026-12-26)
- Assessment (2026-12-28): Active. Android 1.0.7 is a test release.

## Best practices
- **Scenario:** First trial → **How to use:** Ask Pilot to add 12 and 30 in Calculator and check the result.
- **Scenario:** Privacy → **How to use:** Disconnect after installing the local model and repeat the same question.

## Alternatives
- **Windows Voice Access** — for desktop commands.
- **Android Voice Access** — for spoken phone navigation.

## Verdict summary
- ✅ **Use:** If you can supervise voice-driven actions on screen.
- ❌ **Skip:** If critical actions must run unattended.
