# TEMPU — a Mac music studio for arranging recordings and MIDI with AI

**Repo:** https://github.com/ethanplusai/tempu · **Language:** JavaScript · **License:** MIT

## What does it do?
TEMPU pairs a multitrack arrangement editor with a chat panel. Hum a melody, ask Ollama, Codex or Claude Code for accompaniment, then adjust individual notes.

## Use cases
- Write a bass line for a rough vocal.
- Record a motif on a MIDI keyboard.
- Audition different pitch correction settings on one take.

## Pros
- Prompt dictation runs on the Mac and can be corrected before sending.
- Edit agent suggestions in the piano roll.
- Share a draft of notes and timing instead of audio.

## Cons
- The app targets macOS only.
- Records the system input as mono 24-bit WAV.
- Free recording is limited to five minutes and dictation to two.
- Monitoring adds about 16 ms of processing to device latency.

## Repo health
- **Data as of 2026-12-28:** Stars: **202** · Forks: **34** · Open issues/PRs: **1** · Last commit: [2026-12-22](https://github.com/ethanplusai/tempu/commit/5969b5148eb88bdd7b88506c5a6950fdf067a0ad) · Latest release: none · Last push: 2026-12-25 · Archived: no · [GitHub](https://github.com/ethanplusai/tempu)
- Assessment (2026-12-27): active, with no GitHub release yet.

## Best practices
- **Scenario:** Vocal recording → **How to use:** Make a short test with wired headphones and adjust timing with Offset.
- **Scenario:** Sharing a melody → **How to use:** Review the up to 64 notes extracted by Draft for chat before sending.
- **Scenario:** Pitch correction → **How to use:** Compare Natural with the original on a solo voice.

## Alternatives
- **GarageBand** — For quick recording with built-in virtual instruments.
- **Logic Pro** — For long sessions with multiple microphones.

## Verdict summary
- ✅ **Use:** If you want to develop short musical ideas with an agent and edit the notes on Mac.
- ❌ **Skip:** If you need long uninterrupted stereo input recording.
