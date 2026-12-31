# Notype — Mac dictation that cleans up speech and inserts it into the active field

**Repo:** https://github.com/nishant-Tiwari24/notype · **Language:** Swift · **License:** MIT

## What does it do?
Hold Fn on a Mac and speak. Notype sends the recording to your chosen provider, removes filler words, adds punctuation and inserts the result into your app when you release the key.

Windows audio code separates device discovery and input preference. The flow file handles display layers. Visible activity alone does not confirm which microphone was selected after a device change. Relevant files — [Windows/flow.py](https://github.com/nishant-Tiwari24/notype/blob/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/Windows/flow.py) and [Windows/audio.py](https://github.com/nishant-Tiwari24/notype/blob/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/Windows/audio.py).

**Repository layout.** Of 313 files in the [inspected Git tree](https://github.com/nishant-Tiwari24/notype/tree/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88), 10 sit at the root. Leading directories by file count include `Windows/` (95), `Sources/` (74) and `linux/` (46). The most frequent extensions under `Windows/` account for 86 `.py`, 4 `.md` and 2 `.ps1` files. 87 source files match test naming patterns, including [Tests/TestMain.swift](https://github.com/nishant-Tiwari24/notype/blob/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/Tests/TestMain.swift) and [Windows/test_flow.py](https://github.com/nishant-Tiwari24/notype/blob/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/Windows/test_flow.py). This counts files, not test cases or coverage. There are 5 GitHub Actions definitions. See [.github/workflows/check.yml](https://github.com/nishant-Tiwari24/notype/blob/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/.github/workflows/check.yml) and [.github/workflows/labeler.yml](https://github.com/nishant-Tiwari24/notype/blob/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/.github/workflows/labeler.yml) for triggers and runner environments.

Check how soon the first syllable is captured after pressing Fn. Repeat a missing name halfway through a sentence to distinguish startup delay from a vocabulary issue.

Compare numeric transcripts before and after cleanup. Treating version separators as decimal punctuation can damage a correctly recognized identifier.

## Use cases
- Dictate a code review comment inside your editor.
- Capture notes after a meeting.
- Draft a long email reply.

## Pros
- It stores your own API key in the Mac Keychain.
- You can choose Groq or another OpenAI-compatible server.
- An optional setting returns text to the field where dictation started.

## Cons
- Audio leaves the device with the default Groq configuration.
- Provider fees and quotas may apply.
- Some Wayland fields require manual pasting.
- Automatic cleanup can alter names and code terms.

## Repo health
- **Data as of 2026-12-28:** Stars: **401** · Forks: **47** · Open issues/PRs: **3** · Last commit: [2026-12-24](https://github.com/nishant-Tiwari24/notype/commit/5ac90ef458c105434fc095495639dadf677d42d1) · Latest release: none · Last push: 2026-12-24 · Archived: no · [GitHub](https://github.com/nishant-Tiwari24/notype)
- Assessment (2026-12-27): active. The Windows build is a preview.

**Development history.** The [30 commits examined on the default branch](https://github.com/nishant-Tiwari24/notype/commits/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/) span 4 distinct dates from 2026-12-23 through 2026-12-29. Of these, 19 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-29 · 927ba92](https://github.com/nishant-Tiwari24/notype/commit/927ba92e5eaeeb14d90fcb627e80621f1fdf3c2b) — 2 additions and 0 deletions across 1 file. Files touched — `Windows/test_transport_integration.py`.

- [2026-12-29 · 07820d1](https://github.com/nishant-Tiwari24/notype/commit/07820d1e3d37fe5cf2c235b27a9898cf80da4c12) — 21 additions and 3 deletions across 2 files. Files touched — `Windows/test_theme.py` and `Windows/theme.py`.

- [2026-12-25 · 64ce15c](https://github.com/nishant-Tiwari24/notype/commit/64ce15c39fcd9d5267f41b869ed14f3818c43945) — 78 additions and 5 deletions across 5 files. The largest line changes were in `Tests/PostProcessingServiceTests.swift` and `Sources/LLMAPITransport.swift`.

## Best practices

**From utterance to result**

For Notype, include a software version and a colleague's name in one short utterance. Prepare everyday speech, a project name with a number and a meaning-changing negative. Repeat at normal speed and with pauses. A pause interpreted as the end of a sentence can detach a correction from the statement it revises. Word counts alone miss that failure.

Email capitalization and punctuation can damage file paths. Dictate a folder, hyphen, slash and extension into plain text first. Check for a trailing newline. Review text that could execute in a terminal manually before submission.

- **Scenario:** Switching fields → **How to use:** Enable Insert into the original field and test with two blank drafts.
- **Scenario:** Private notes → **How to use:** Verify local speech and cleanup services and test a sample offline.
- **Scenario:** Technical comment → **How to use:** Compare variable names with the source before posting.

**Worked example.** Dictate a filename, version and negative statement in a bug report. Say that the update did not fix the problem. Fluent cleanup can reverse the report if it loses the negative. Switch windows before releasing Fn and observe the destination. The Windows code has its own input path, so verify shortcuts independently of the Mac workflow.

**Scope.** We inspected [README.md](https://github.com/nishant-Tiwari24/notype/blob/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CHANGELOG.md](https://github.com/nishant-Tiwari24/notype/blob/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/CHANGELOG.md) and [CONTRIBUTING.md](https://github.com/nishant-Tiwari24/notype/blob/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/CONTRIBUTING.md).

## Alternatives

- **[betterwispr](https://star-signal.winternai.workers.dev/en/repos/betterwispr/)** — Local dictation and meeting notes for macOS, paid since 0.2.
- **[openhoot](https://star-signal.winternai.workers.dev/en/repos/openhoot/)** — Offline English and Chinese dictation for Mac.
- **[Psyflow](https://star-signal.winternai.workers.dev/en/repos/Psyflow/)** — zero-trust dictation for Mac that runs on-device at cloud-grade accuracy in ~130 ms, free and open source.

## Verdict summary
- ✅ **Use:** If you want cross-app Mac dictation with a provider of your choice.
- ❌ **Skip:** If you need offline operation out of the box or a verbatim record.
