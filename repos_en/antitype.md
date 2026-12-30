# Antitype — a Mac agent you can video call using an avatar with your face and voice

**Repo:** https://github.com/dominikbraun/antitype · **Language:** Python · **License:** Apache-2.0

## What does it do?
Antitype creates a live avatar from one photo and synthesizes your voice from a short recording. You can call from your phone to ask about progress as the agent operates your Mac.

Core tests alongside the configuration cover existing environment values and embedded quotes. Check which settings take precedence without sharing secret values when a connection behaves unexpectedly. Relevant files — [antitype.toml](https://github.com/dominikbraun/antitype/blob/65582c621203494d7992ea0baf300fd8b4ef4f97/antitype.toml) and [tests/test_core.py](https://github.com/dominikbraun/antitype/blob/65582c621203494d7992ea0baf300fd8b4ef4f97/tests/test_core.py).

**Setup.** See [pyproject.toml](https://github.com/dominikbraun/antitype/blob/65582c621203494d7992ea0baf300fd8b4ef4f97/pyproject.toml) for the declared environment. Version constraint — `Python >=3.12,<3.13`. The dependency list includes `mlx-audio`, `mlx-whisper`, `huggingface-hub`, `livekit-agents[anam,anthropic,silero]` and `anthropic`.

**Repository layout.** Of 33 files in the [inspected Git tree](https://github.com/dominikbraun/antitype/tree/65582c621203494d7992ea0baf300fd8b4ef4f97), 8 sit at the root. Leading directories by file count include `antitype/` (17), `spikes/` (5) and `web/` (2). The most frequent extensions under `antitype/` account for 17 `.py` files. 1 source file matches test naming patterns, including [tests/test_core.py](https://github.com/dominikbraun/antitype/blob/65582c621203494d7992ea0baf300fd8b4ef4f97/tests/test_core.py). This counts files, not test cases or coverage.

Local speech does not imply local video. The README says an image is uploaded to Anam for the live avatar. Review that transfer separately before a call.

Distinguish ending a call from terminating delegated work. Establish stop behavior before allowing outward-facing tasks.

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

**Development history.** The [30 commits examined on the default branch](https://github.com/dominikbraun/antitype/commits/65582c621203494d7992ea0baf300fd8b4ef4f97/) span 2 distinct dates from 2026-12-19 through 2026-12-21. Of these, 1 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-21 · 65582c6](https://github.com/dominikbraun/antitype/commit/65582c621203494d7992ea0baf300fd8b4ef4f97) — 0 additions and 368 deletions across 2 files. Files touched — `BRIEF.md` and `PLAN.md`.

- [2026-12-21 · 72cb036](https://github.com/dominikbraun/antitype/commit/72cb036b3b6c0a58151546d4089b2e054d952088) — 23 additions and 40 deletions across 1 file. Files touched — `README.md`.

- [2026-12-21 · b257c88](https://github.com/dominikbraun/antitype/commit/b257c8856999aa0bf735c2a9c4582f90be32a688) — 201 additions and 0 deletions across 1 file. Files touched — `LICENSE`.

## Best practices

**From utterance to result**

During an Antitype call, track the spoken reply and the actual desktop effect independently. Prepare everyday speech, a project name with a number and a meaning-changing negative. Repeat at normal speed and with pauses. A pause interpreted as the end of a sentence can detach a correction from the statement it revises. Word counts alone miss that failure.

Interrupt a spoken request and time both the avatar falling silent and desktop work stopping. Silence need not cancel a task. Count open blank documents after disconnection. Review speech, visual representation and action channels independently.

- **Scenario:** Voice setup → **How to use:** Pair an 8–12 second mono 24 kHz clip with an exact transcript and run `uv run antitype test-voice`.
- **Scenario:** First run → **How to use:** Run `prefetch` followed by `onboard` to check models and permissions.
- **Scenario:** Control test → **How to use:** Block sensitive apps and test the stop control in a blank TextEdit document.

**Worked example.** In a private trial using your own likeness, request a blank note. Record when the spoken reply ends and when the note actually opens. Avatar acknowledgement can create a premature impression of completion. If the call drops, inspect the task on the computer before issuing the request again.

**Scope.** We inspected [README.md](https://github.com/dominikbraun/antitype/blob/65582c621203494d7992ea0baf300fd8b4ef4f97/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives
A single shortcut may need no avatar latency. LiveKit Agents offers custom call infrastructure. Evaluate Antitype for delegated work while away from the screen.

- **LiveKit Agents** — to design your own call flow.
- **macOS Shortcuts** — for predefined local tasks.

## Verdict summary
- ✅ **Use:** If you want to prototype an agent you can follow over a video call on an Apple silicon Mac.
- ❌ **Skip:** If your photo and screen contents must stay on the device.
