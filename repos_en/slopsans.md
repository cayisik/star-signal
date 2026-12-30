# Slop Sans — a font that underlines English clichés as you type

**Repo:** https://github.com/context-dot-dev/slopsans · **Language:** Python · **License:** SIL OFL for the font, unspecified for code

## What does it do?
Slop Sans uses OpenType rules to recognize and underline specific word sequences. In the browser editor, you read each highlighted phrase in context and decide whether to change it.

Inspect score table preparation in positioning and shaping in the checker. A listed expression may render differently across text engines. Opening the same sample in another editor helps isolate presentation. Relevant files — [positioning.py](https://github.com/context-dot-dev/slopsans/blob/af4222c3fc2cca9315d18497eb586ce90ff28d8c/positioning.py) and [eval/check.py](https://github.com/context-dot-dev/slopsans/blob/af4222c3fc2cca9315d18497eb586ce90ff28d8c/eval/check.py).

**Setup.** See [requirements.txt](https://github.com/context-dot-dev/slopsans/blob/af4222c3fc2cca9315d18497eb586ce90ff28d8c/requirements.txt) for the declared environment. The dependency list includes `brotli`, `fonttools`, `greenlet`, `pillow` and `playwright`.

**Repository layout.** Of 114 files in the [inspected Git tree](https://github.com/context-dot-dev/slopsans/tree/af4222c3fc2cca9315d18497eb586ce90ff28d8c), 9 sit at the root. Leading directories by file count include `eval/` (50), `training/` (19) and `playground/` (14). The most frequent extensions under `eval/` account for 30 `.json`, 12 `.py` and 4 `.png` files.

The prefix-index change targets matching performance. Add a letter to turn a complete word into part of a longer word. The old mark should disappear. Delete that letter and check whether the original underline returns. This exercises incremental editing as well as a static paste.

A teammate without the font may never see its marks. Move shared editorial decisions into document comments.

## Use cases
- Find clichés in a newsletter opening.
- Review a Markdown draft.
- Demonstrate stock phrases in a writing workshop.
- Add visual cues to a web editor.

## Pros
- The font itself needs no model.
- The editor keeps text in the browser.
- An offline editor is available.
- You can download drafts as files.

## Cons
- Phrase matches cannot establish authorship.
- The host app must support OpenType contextual alternates.
- English test results provide no benchmark for Turkish.
- The editor’s passage check covers only the first 160 words of drafts with at least 45 words.

## Repo health
- **Data as of 2026-12-28:** Stars: **734** · Forks: **23** · Open issues/PRs: **5** · Last commit: [2026-12-24](https://github.com/context-dot-dev/slopsans/commit/af4222c3fc2cca9315d18497eb586ce90ff28d8c) · Latest release: none · Last push: 2026-12-24 · Archived: no · [GitHub](https://github.com/context-dot-dev/slopsans)
- Assessment (2026-12-27): active. Part of the test set also informed rule development.

**Development history.** The [11 commits examined on the default branch](https://github.com/context-dot-dev/slopsans/commits/af4222c3fc2cca9315d18497eb586ce90ff28d8c/) span 3 distinct dates from 2026-12-22 through 2026-12-24. Of these, 4 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-12-24 · af4222c](https://github.com/context-dot-dev/slopsans/commit/af4222c3fc2cca9315d18497eb586ce90ff28d8c) — 271 additions and 64 deletions across 4 files. The largest line changes were in `build.py` and `eval/phrase_perf.py`.

- [2026-12-23 · 7a1b1f0](https://github.com/context-dot-dev/slopsans/commit/7a1b1f05c76eeb37c98d56ee669c15d8055b04d8) — 24 additions and 0 deletions across 2 files. Files touched — `README.md` and `CITATION.cff`.

- [2026-12-23 · 728f36d](https://github.com/context-dot-dev/slopsans/commit/728f36db322daebc8d9a322725c06a6c29c8c7f7) — 68 additions and 2 deletions across 4 files. The largest line changes were in `playground/app/style.css` and `playground/app/context-dev-logo-blue-black.svg`.

## Best practices

**Checking interface behavior across environments**

Open a Slop Sans test phrase in a browser and a native editor side by side. Capture a baseline at default scale. Adjust only one setting at a time. Zoom, width and input method can interact. Note automatic scale changes when switching displays and distinguish physical pixels from logical width in screenshots.

Take a sample of your writing and count marks that actually trigger edits. Separate quotations and technical terms. If these dominate, limit the font to early drafts. Reread with the publication typeface to catch sentence problems concealed by distracting underlines.

- **Scenario:** Setup test → **How to use:** Type “Let that sink in” and check for the underline.
- **Scenario:** Long article → **How to use:** Review sections of 45–160 words for passage checks.
- **Scenario:** Publication → **How to use:** Export the draft and proofread it in the publication font.

**Worked example.** Display one English cliché in prose, in quotation marks and across a line break. Switch fonts and check that the mark disappears while the text remains intact. A quotation can misrepresent the author's style. Examine each phrase in context before editing. Unmarked Turkish prose provides no evidence of originality.

**Scope.** We inspected [README.md](https://github.com/context-dot-dev/slopsans/blob/af4222c3fc2cca9315d18497eb586ce90ff28d8c/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives
Vale leaves a review record. Slop Sans offers live cues. Keep style preferences separate from grammar findings when adding LanguageTool.

- **LanguageTool** — for spelling and grammar checks.
- **Vale** — for enforcing team style rules in CI.

## Verdict summary
- ✅ **Use:** If you want to spot clichés while drafting in English.
- ❌ **Skip:** If you need to prove authorship or check Turkish grammar.
