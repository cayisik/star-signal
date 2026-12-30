# TEMPU — a Mac music studio for arranging recordings and MIDI with AI

**Repo:** https://github.com/ethanplusai/tempu · **Language:** JavaScript · **License:** MIT

## What does it do?
TEMPU pairs a multitrack arrangement editor with a chat panel. Hum a melody, ask Ollama, Codex or Claude Code for accompaniment, then adjust individual notes.

Studio Link state and propose paths are separate from the browser MIDI writer. A visible proposal does not establish that an export changed. Check region lengths in a separate reader. Relevant files — [studio_link.py](https://github.com/ethanplusai/tempu/blob/5969b5148eb88bdd7b88506c5a6950fdf067a0ad/studio_link.py) and [Web/midi.js](https://github.com/ethanplusai/tempu/blob/5969b5148eb88bdd7b88506c5a6950fdf067a0ad/Web/midi.js).

**Repository layout.** Of 101 files in the [inspected Git tree](https://github.com/ethanplusai/tempu/tree/5969b5148eb88bdd7b88506c5a6950fdf067a0ad), 12 sit at the root. Leading directories by file count include `Web/` (38), `Studio/` (20) and `Tests/` (14). The most frequent extensions under `Web/` account for 28 `.js`, 9 `.css` and 1 `.html` files. 6 source files match test naming patterns, including [Tests/check.sh](https://github.com/ethanplusai/tempu/blob/5969b5148eb88bdd7b88506c5a6950fdf067a0ad/Tests/check.sh) and [Tests/VocalSweep.cpp](https://github.com/ethanplusai/tempu/blob/5969b5148eb88bdd7b88506c5a6950fdf067a0ad/Tests/VocalSweep.cpp). This counts files, not test cases or coverage. There is one GitHub Actions definition. See [.github/workflows/check.yml](https://github.com/ethanplusai/tempu/blob/5969b5148eb88bdd7b88506c5a6950fdf067a0ad/.github/workflows/check.yml) for triggers and runner environments.

Separate dictating an edit from recording a take. The first should yield an instruction, while the second should produce an audio region with duration and placement.

Record the selected region's end time. A shortened gap can leave the next spoken passage overlapping.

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

**Development history.** The [30 commits examined on the default branch](https://github.com/ethanplusai/tempu/commits/5969b5148eb88bdd7b88506c5a6950fdf067a0ad/) span 5 distinct dates from 2026-12-16 through 2026-12-22. Of these, 6 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-22 · 5969b51](https://github.com/ethanplusai/tempu/commit/5969b5148eb88bdd7b88506c5a6950fdf067a0ad) — 377 additions and 42 deletions across 11 files. The largest line changes were in `Web/activity.js` and `Studio/AgentActivity.swift`.

- [2026-12-21 · e2820ca](https://github.com/ethanplusai/tempu/commit/e2820ca985d90fe337b18bfc886a376121781801) — 818 additions and 84 deletions across 14 files. The largest line changes were in `Web/customer.js` and `Studio/Customer.swift`.

- [2026-12-20 · 224079e](https://github.com/ethanplusai/tempu/commit/224079ea1f104798a4c78e214d331df8f1d5b00f) — 4 additions and 4 deletions across 3 files. The largest line changes were in `Info.plist` and `README.md`.

## Best practices

**Checking round-trip fidelity**

Mark the exact boundaries of a spoken clip before editing it in TEMPU. Preserve an untouched original. Edit one element in a duplicate and save under a new name. Close the preview and reopen it. Verify unchanged areas too. A second reader matching the recipient's actual software can reveal differences hidden by the originating application.

Record input and output sample rates. Compare sharp transients at both ends of a long spoken recording. Equal offsets suggest a fixed delay. Drift that increases over time warrants checking time conversion and sample rates before moving clips.

- **Scenario:** Vocal recording → **How to use:** Make a short test with wired headphones and adjust timing with Offset.
- **Scenario:** Sharing a melody → **How to use:** Review the up to 64 notes extracted by Draft for chat before sending.
- **Scenario:** Pitch correction → **How to use:** Compare Natural with the original on a solo voice.

**Worked example.** Put a short recording of your own speech and a silent MIDI region in the same project. Move one and check the start of the other. Reopen a project copy. The visual position, saved timestamp and exported audio onset may differ. One hand clap at the start of the spoken recording provides a clear reference.

**Scope.** We inspected [README.md](https://github.com/ethanplusai/tempu/blob/5969b5148eb88bdd7b88506c5a6950fdf067a0ad/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives
Separate microphone routing from requesting an edit through chat. Compare GarageBand and Logic Pro using a short speech region and check timing after transfer.

- **GarageBand** — For quick recording with built-in virtual instruments.
- **Logic Pro** — For long sessions with multiple microphones.

## Verdict summary
- ✅ **Use:** If you want to develop short musical ideas with an agent and edit the notes on Mac.
- ❌ **Skip:** If you need long uninterrupted stereo input recording.
