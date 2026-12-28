# Antitype — a Mac agent you can video call using an avatar with your face and voice

**Repo:** https://github.com/dominikbraun/antitype · **Language:** Python · **License:** Apache-2.0

## What does it do?
Antitype creates a live avatar from one photo and synthesizes your voice from a short recording. You can call from your phone to ask about progress as the agent operates your Mac.

## Use cases
- Have the agent draft a short summary in TextEdit.
- Follow a desktop task from a phone.
- Prototype an interface that speaks in your voice.
- Study agent interaction during a video call.

## Pros
- Qwen3-TTS synthesizes speech on the Mac.
- LiveKit supports calls from phones and computers.
- It includes an app blocklist and emergency stop.
- Separate commands check setup and test voice synthesis.

## Cons
- Requires an Apple silicon Mac.
- Requires LiveKit Cloud, Anam and Anthropic keys.
- The photo goes to Anam. The Claude API can inspect the screen.
- Desktop control and emergency stop require broad macOS permissions.

## Repo health
- **Data as of 2026-12-28:** Stars: **295** · Forks: **56** · Open issues/PRs: **1** · Last commit: [2026-12-21](https://github.com/dominikbraun/antitype/commit/65582c621203494d7992ea0baf300fd8b4ef4f97) · Latest release: none · Last push: 2026-12-21 · Archived: no · [GitHub](https://github.com/dominikbraun/antitype)
- Assessment (2026-12-27): active. Record the commit you test as there is no packaged release.

## Best practices
- **Scenario:** Voice setup → **How to use:** Pair an 8–12 second mono 24 kHz clip with an exact transcript and run `uv run antitype test-voice`.
- **Scenario:** First run → **How to use:** Run `prefetch` followed by `onboard` to check models and permissions.
- **Scenario:** Control test → **How to use:** Block sensitive apps and test the stop control in a blank TextEdit document.

## Alternatives
- **LiveKit Agents** — to design your own call flow.
- **macOS Shortcuts** — for predefined local tasks.

## Verdict summary
- ✅ **Use:** If you want to prototype an agent you can follow over a video call on an Apple silicon Mac.
- ❌ **Skip:** If your photo and screen contents must stay on the device.
