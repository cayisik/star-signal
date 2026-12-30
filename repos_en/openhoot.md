# OpenHoot — Offline English and Chinese dictation for Mac

**Repo:** https://github.com/etoilee-ai/openhoot · **Language:** Swift · **License:** MIT

## What does it do?
OpenHoot is a Mac dictation app that types your speech where the cursor is. Press Right Option and speak. Dictation offers English and Chinese. Speech becomes text locally; optional cloud proofreading tries to repair wrong names.

## Use cases
- Write email or notes by voice.
- Use English product names in Chinese speech.
- Record both sides of a call with permission.
- Add punctuation to messy spoken notes.

## Pros
- **Works where you type:** text goes into the active field.
- **There is an offline path:** dictate without an account after models download.
- **Quick undo:** automatic correction offers Undo for five seconds.
- **Intel is included:** separate packages cover both processor types.

## Cons
- **Only two dictation languages:** choices are English and Chinese.
- **Cloud correction is on by default:** with Codex connected, the full recording and draft may go to OpenAI; turn off `Enable proofreading` to stop it.
- **Usage sharing is preselected:** clear the box during first setup if you do not want it.
- **It can paste into the wrong place:** if you change apps or enter a password field, text may go there.
- **It asks for three broad permissions:** setup includes screen and system audio even for dictation alone.

## Repo health
- **Data as of 2026-12-30:** Stars: **115** · Forks: **2** · Open issues/PRs: **8** · Last commit: [2026-12-30](https://github.com/etoilee-ai/openhoot/commit/64399bc7e45fb42248bc7c284e6721f921c2618f) · Latest release: [v2026.12.99](https://github.com/etoilee-ai/openhoot/releases/tag/v2026.12.99) (2026-12-25) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/etoilee-ai/openhoot)
- Assessment (2026-12-30): **active** — v2026.12.99 is available, last changed on December 30, 2026. The documentation was reviewed; dictation was not tested.

## Best practices
- **Scenario:** Private use → **How to use:** Turn off cloud proofreading and usage sharing before the first dictation.
- **Scenario:** First test → **How to use:** Speak into an empty TextEdit document and leave the cursor in place until text appears.
- **Scenario:** Call → **How to use:** Get permission from everyone and check `You` and `Them` on a short recording.

## Alternatives
- **macOS Dictation** — If you need another language and the built-in feature is enough.
- **MacWhisper** — If you want to transcribe an existing audio file.
- **VoiceInk** — If you want to compare another local dictation app on Mac.

## Verdict summary
- ✅ **Use:** If you dictate English or Chinese on a Mac and will set privacy options first.
- ❌ **Skip:** If you need another language or cannot grant screen and audio access.
