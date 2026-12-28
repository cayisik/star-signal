# Slop Sans — a font that underlines English clichés as you type

**Repo:** https://github.com/context-dot-dev/slopsans · **Language:** Python · **License:** SIL OFL for the font, unspecified for code

## What does it do?
Slop Sans uses OpenType rules to recognize and underline specific word sequences. In the browser editor, you read each highlighted phrase in context and decide whether to change it.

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

## Best practices
- **Scenario:** Setup test → **How to use:** Type “Let that sink in” and check for the underline.
- **Scenario:** Long article → **How to use:** Review sections of 45–160 words for passage checks.
- **Scenario:** Publication → **How to use:** Export the draft and proofread it in the publication font.

## Alternatives
- **LanguageTool** — for spelling and grammar checks.
- **Vale** — for enforcing team style rules in CI.

## Verdict summary
- ✅ **Use:** If you want to spot clichés while drafting in English.
- ❌ **Skip:** If you need to prove authorship or check Turkish grammar.
