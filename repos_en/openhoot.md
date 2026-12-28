# OpenHoot — Offline English and Chinese dictation for Mac

**Repo:** https://github.com/etoilee-ai/openhoot · **Language:** Swift · **License:** MIT

## What does it do?
Hold Right Option to speak. OpenHoot inserts text into the focused field on release and can remove repetitions locally.

## Use cases
- Draft emails.
- Use English product names in Chinese speech.
- Capture both sides of a call with consent.
- Punctuate spoken notes.

## Pros
- Works without an account after model download.
- Offers Intel and Apple silicon builds.
- Labels microphone and app audio separately.
- Lets you undo cloud corrections.

## Cons
- Requires macOS 15+.
- Setup needs three permissions including screen recording.
- Cloud proofreading needs Apple silicon and compatible Codex access.
- This feature can send audio and text to OpenAI.

## Repo health
- **Data as of 2026-12-28:** Stars: **113** · Forks: **2** · Open issues/PRs: **3** · Last commit: [2026-12-25](https://github.com/etoilee-ai/openhoot/commit/04af5e188c4abff1af261629d17bf411828c2f65) · Latest release: [v2026.12.99](https://github.com/etoilee-ai/openhoot/releases/tag/v2026.12.99) (2026-12-25) · Last push: 2026-12-25 · Archived: no · [GitHub](https://github.com/etoilee-ai/openhoot)
- Assessment (2026-12-28): active. Test correction behavior in your editor on the latest build.

## Best practices
- **Scenario:** Offline use → **How to use:** Download models and disable Enable proofreading under Capture.
- **Scenario:** Wrong name → **How to use:** Click Undo within five seconds before typing again.
- **Scenario:** Calls → **How to use:** Check You and Them labels on a short sample first.

## Alternatives
- **macOS Dictation** — for built-in input.
- **MacWhisper** — for prerecorded files.

## Verdict summary
- ✅ **Use:** If you want to dictate English or Chinese directly into Mac apps.
- ❌ **Skip:** If Turkish support is essential or you cannot grant screen recording access.
