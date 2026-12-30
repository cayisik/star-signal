# Speechless — offline English dictation that reads your lips through a Mac camera

**Repo:** https://github.com/andytyler/speechless · **Language:** Swift · **License:** MIT

## What does it do?
Speechless reads lip movements through the Mac camera while the microphone stays off. Hold Right Option and mouth a sentence in English. A preview appears at the top of the screen. Release the key to paste at the cursor.

Lip cropping includes smoothing and transformation. Punctuation has its own worker. Investigate cropping when errors track head movement and final formatting when correct words are split incorrectly. Relevant files — [Engine/flcrops.py](https://github.com/andytyler/speechless/blob/4daee8985574f964437d9e2fedc8a8fbed4e52a6/Engine/flcrops.py) and [Engine/punctuation.py](https://github.com/andytyler/speechless/blob/4daee8985574f964437d9e2fedc8a8fbed4e52a6/Engine/punctuation.py).

**Repository layout.** Of 91 files in the [inspected Git tree](https://github.com/andytyler/speechless/tree/4daee8985574f964437d9e2fedc8a8fbed4e52a6), 5 sit at the root. Leading directories by file count include `Sources/` (27), `Tests/` (23) and `Engine/` (16). The most frequent extensions under `Sources/` account for 27 `.swift` files. 23 source files match test naming patterns, including [Tests/Engine/test_live.py](https://github.com/andytyler/speechless/blob/4daee8985574f964437d9e2fedc8a8fbed4e52a6/Tests/Engine/test_live.py) and [Tests/Engine/test_punctuation.py](https://github.com/andytyler/speechless/blob/4daee8985574f964437d9e2fedc8a8fbed4e52a6/Tests/Engine/test_punctuation.py). This counts files, not test cases or coverage.

## Use cases
- Draft a short reply quietly in a shared office.
- Take notes in a noisy room without using a microphone.
- Test how the reader interprets different phrases in Playground without pasting anything.

## Pros
- The packaged app includes the files for recognition and automatic punctuation. Ordinary dictation works offline.
- Double-tap Right Option for hands-free dictation.
- Esc cancels the paste. The app keeps no dictation history.

## Cons
- Requires Apple silicon and macOS 14 or later. English only.
- Requires Camera and Accessibility permissions. Your face must remain visible and similar lip movements can produce the wrong word.
- The clipboard and destination app may retain text. Completing the optional Practise six phrases exercise uploads six silent mouth clips and sentence IDs after all six match.
- Building from source requires converting a 4.85 GB FLARE checkpoint. Model terms are documented separately.

## Repo health
- **Data as of 2026-12-28:** Stars: **140** · Forks: **10** · Open issues/PRs: **6** · Last commit: [2026-12-22](https://github.com/andytyler/speechless/commit/4daee8985574f964437d9e2fedc8a8fbed4e52a6) · Latest release: none · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/andytyler/speechless)
- Assessment (2026-12-27): active research preview. Measure accuracy in your own lighting.

**Development history.** The [8 commits examined on the default branch](https://github.com/andytyler/speechless/commits/4daee8985574f964437d9e2fedc8a8fbed4e52a6/) fall on a single date, 2026-12-22. Of these, 0 have multiple parents. Initial upload fixes are a weak predictor of future response times.

- [2026-12-22 · 4daee89](https://github.com/andytyler/speechless/commit/4daee8985574f964437d9e2fedc8a8fbed4e52a6) — 7 additions and 7 deletions across 1 file. Files touched — `README.md`.

- [2026-12-22 · 433e5ce](https://github.com/andytyler/speechless/commit/433e5ce1c6701a55c14ff3ee7a9ebc4bf8db9435) — 43 additions and 5 deletions across 4 files. The largest line changes were in `script/verify_camera.py` and `script/build_and_run.sh`.

- [2026-12-22 · 554d59d](https://github.com/andytyler/speechless/commit/554d59dab889afb26ddae5b7b3992875372bea48) — 87 additions and 27 deletions across 7 files. The largest line changes were in `Sources/Speechless/Views/Onboarding.swift` and `Tests/SpeechlessTests/ModelSetupTests.swift`.

## Best practices

**From utterance to result**

Start Speechless with a short trial in even light and keep the full mouth in view. Prepare everyday speech, a project name with a number and a meaning-changing negative. Repeat at normal speed and with pauses. A pause interpreted as the end of a sentence can detach a correction from the statement it revises. Word counts alone miss that failure.

Track names and dates separately. One wrong word out of a hundred can still change a deadline. Include startup, waiting, correction and destination verification in elapsed time. Report first use separately from warm runs. Time manual entry of the same information to understand the actual savings.

- **Scenario:** First trial → **How to use:** Try ten short phrases from your daily work in Playground and count how many need correction.
- **Scenario:** Messaging → **How to use:** Paste into a draft first. Check names, numbers and negations before sending.
- **Scenario:** Keeping video private → **How to use:** Stick to ordinary dictation. Skip discards an unfinished practice set. Use Settings → Remove shared clips to withdraw previous submissions.

**Worked example.** Silently articulate the same English sentence facing forward and then slightly sideways under equal lighting. Count lexical errors separately from punctuation. Context may choose between visually similar words. Repeat with an unexpected proper name. A fluent sentence can still have the wrong name, so review names before sending short messages.

**Scope.** We inspected [README.md](https://github.com/andytyler/speechless/blob/4daee8985574f964437d9e2fedc8a8fbed4e52a6/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives
Compare correction time against macOS Dictation when speech is possible. MacWhisper uses existing audio, so different input information complicates direct error comparisons.

- **macOS Dictation** — for speaking aloud without facing a camera.
- **MacWhisper** — for transcribing existing audio recordings.

## Verdict summary
- ✅ **Use:** If you want to draft short English messages quietly on an Apple silicon Mac and can review the output.
- ❌ **Skip:** If you need Turkish dictation, Intel Mac support or a transcript without review, or cannot grant camera access.
