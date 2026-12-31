# Wingsuit — a voice assistant that operates Mac apps

**Repo:** https://github.com/loperdev/wingsuit · **Language:** Swift · **License:** MIT

## What does it do?
Wingsuit translates a spoken request into steps inside an app. Its assistant Wilco reads buttons and fields through macOS Accessibility to carry out the task.

The Swift document code handles cells and inline content. UndoStack and Step live separately. For a spreadsheet edit, compare how many cells changed with how many steps appear in history. Relevant files — [Sources/Docs.swift](https://github.com/loperdev/wingsuit/blob/df6657e54c181a479e6945fe6b60652af55022ee/Sources/Docs.swift) and [Sources/Undo.swift](https://github.com/loperdev/wingsuit/blob/df6657e54c181a479e6945fe6b60652af55022ee/Sources/Undo.swift).

**Repository layout.** Of 109 files in the [inspected Git tree](https://github.com/loperdev/wingsuit/tree/df6657e54c181a479e6945fe6b60652af55022ee), 7 sit at the root. Leading directories by file count include `Sources/` (43), `Resources/` (24) and `assets/` (10). The most frequent extensions under `Sources/` account for 43 `.swift` files. 3 source files match test naming patterns, including [tests/Checks.swift](https://github.com/loperdev/wingsuit/blob/df6657e54c181a479e6945fe6b60652af55022ee/tests/Checks.swift) and [voice/tests/testclient.py](https://github.com/loperdev/wingsuit/blob/df6657e54c181a479e6945fe6b60652af55022ee/voice/tests/testclient.py). This counts files, not test cases or coverage. There is one GitHub Actions definition. See [.github/workflows/test.yml](https://github.com/loperdev/wingsuit/blob/df6657e54c181a479e6945fe6b60652af55022ee/.github/workflows/test.yml) for triggers and runner environments.

Check Apple silicon and macOS 26 requirements before installation. Choosing a local model instead of a hosted provider changes more than latency. Establish what part of the window can be read, where the request is sent and which component supplies spoken output. Verify the actual configuration on the Mac used for the trial.

When filling cells, check whether the assistant preserves the header row. Correct numbers in the wrong column can still corrupt a sheet.

## Use cases
- Sort files into folders.
- Draft a Keynote presentation.
- Fill out a browser form.

## Pros
- You can choose a local model or several cloud providers.
- The key-free demo uses a practice folder.
- It asks before sending, paying or deleting.

## Cons
- Requires Apple silicon and macOS 26 or later.
- App control requires broad permissions.
- A cloud model may receive task context.

## Repo health
- **Data as of 2026-12-28:** Stars: **585** · Forks: **65** · Open issues/PRs: **1** · Last commit: [2026-12-17](https://github.com/loperdev/wingsuit/commit/df6657e54c181a479e6945fe6b60652af55022ee) · Latest release: [v0.1.4](https://github.com/loperdev/wingsuit/releases/tag/v0.1.4) (2026-12-17) · Last push: 2026-12-17 · Archived: no · [GitHub](https://github.com/loperdev/wingsuit)
- Assessment (2026-12-27): active, early release. Test your most-used apps.

**Development history.** The [8 commits examined on the default branch](https://github.com/loperdev/wingsuit/commits/df6657e54c181a479e6945fe6b60652af55022ee/) span 3 distinct dates from 2026-12-15 through 2026-12-17. Of these, 0 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-12-17 · df6657e](https://github.com/loperdev/wingsuit/commit/df6657e54c181a479e6945fe6b60652af55022ee) — 3795 additions and 112 deletions across 42 files. The largest line changes were in `Sources/Brain.swift` and `Sources/Film.swift`.

- [2026-12-16 · 57db625](https://github.com/loperdev/wingsuit/commit/57db625df9144817537aed3f29b4167d100088b0) — 99 additions and 10 deletions across 8 files. The largest line changes were in `Sources/Vision.swift` and `Sources/Brain.swift`.

- [2026-12-16 · 7d85f42](https://github.com/loperdev/wingsuit/commit/7d85f42bcea6db389b070dcbe9f4dd93a7906bd1) — 40 additions and 13 deletions across 6 files. The largest line changes were in `extension/background.js` and `README.md`.

## Best practices

**From utterance to result**

Give Wingsuit a cell address and amount. One misheard digit can redirect the edit. Prepare everyday speech, a project name with a number and a meaning-changing negative. Repeat at normal speed and with pauses. A pause interpreted as the end of a sentence can detach a correction from the statement it revises. Word counts alone miss that failure.

Compare bolding the first two rows with bolding headings. An explanatory row can make these different selections. Check highlighted cells before editing and confirm that numbers, text and unrelated formatting remain unchanged afterward.

- **Scenario:** Setup → **How to use:** Choose Watch a demo and inspect changes to the practice folder.
- **Scenario:** Presentation → **How to use:** Request three draft slides and check figures against your source.
- **Scenario:** Form → **How to use:** Ask it to stop after filling the form and review fields before submission.

**Worked example.** Place the same company name in two paragraphs of a disposable document. Request a change only in the second paragraph. Check what undo covers. If a sentence you typed in between disappears too, isolating the agent edit becomes difficult. Evaluate Google Docs and a local editor separately because their edit histories may behave differently.

**Scope.** We inspected [README.md](https://github.com/loperdev/wingsuit/blob/df6657e54c181a479e6945fe6b60652af55022ee/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CONTRIBUTING.md](https://github.com/loperdev/wingsuit/blob/df6657e54c181a479e6945fe6b60652af55022ee/CONTRIBUTING.md), [PRIVACY.md](https://github.com/loperdev/wingsuit/blob/df6657e54c181a479e6945fe6b60652af55022ee/PRIVACY.md) and [SECURITY.md](https://github.com/loperdev/wingsuit/blob/df6657e54c181a479e6945fe6b60652af55022ee/SECURITY.md).

## Alternatives

- **[dardo](https://star-signal.winternai.workers.dev/en/repos/dardo/)** — Run voice commands on a Mac through your existing Claude Code subscription.
- **[open-voice-cursor](https://star-signal.winternai.workers.dev/en/repos/open-voice-cursor/)** — voice control for the Mac mouse and keyboard.

## Verdict summary
- ✅ **Use:** If you want to start and review multi-step Mac tasks by voice.
- ❌ **Skip:** If you use an Intel Mac or cannot grant app control permissions.
