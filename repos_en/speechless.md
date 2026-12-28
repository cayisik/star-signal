# Speechless — offline English dictation that reads your lips through a Mac camera

**Repo:** https://github.com/andytyler/speechless · **Language:** Swift · **License:** MIT

## What does it do?
Speechless reads lip movements through the Mac camera while the microphone stays off. Hold Right Option and mouth a sentence in English. A preview appears at the top of the screen. Release the key to paste at the cursor.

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

## Best practices
- **Scenario:** First trial → **How to use:** Try ten short phrases from your daily work in Playground and count how many need correction.
- **Scenario:** Messaging → **How to use:** Paste into a draft first. Check names, numbers and negations before sending.
- **Scenario:** Keeping video private → **How to use:** Stick to ordinary dictation. Skip discards an unfinished practice set. Use Settings → Remove shared clips to withdraw previous submissions.

## Alternatives
- **macOS Dictation** — for speaking aloud without facing a camera.
- **MacWhisper** — for transcribing existing audio recordings.

## Verdict summary
- ✅ **Use:** If you want to draft short English messages quietly on an Apple silicon Mac and can review the output.
- ❌ **Skip:** If you need Turkish dictation, Intel Mac support or a transcript without review, or cannot grant camera access.
