# humanizer — agent writing skill that cleans up formulaic AI phrasing

**Repo:** https://github.com/blader/humanizer · **Type:** Agent Skill (core instructions in Markdown; GitHub classifies language as Python) · **License:** MIT

## What does it do?
Humanizer instructs a coding or writing agent to spot common AI writing patterns in text and rewrite them more naturally and directly. It checks 26 patterns inspired by Wikipedia's "Signs of AI writing" guide, directing the agent to preserve claims, avoid adding unsourced information, and ask for missing details when needed. It is not a standalone humanizer model or an AI-detector bypass tool: your configured agent/model performs the rewrite.

**Repository layout.** Of 22 files in the [inspected Git tree](https://github.com/blader/humanizer/tree/897c4c2d4ba6af94e842382c0a1df9fea419e121), 7 sit at the root. Leading directories by file count include `.github/` (4), `.claude-plugin/` (2) and `.codex-plugin/` (2). The most frequent extensions under `.github/` account for 4 `.yml` files. There is one GitHub Actions definition. See [.github/workflows/validate.yml](https://github.com/blader/humanizer/blob/897c4c2d4ba6af94e842382c0a1df9fea419e121/.github/workflows/validate.yml) for triggers and runner environments.

## Use cases
- Simplifying AI-drafted blog posts, announcements, and social media copy
- Reducing repetition in READMEs, documentation, and technical explanations
- Aligning text with a user's style based on a writing sample
- Editing only prose in a file while preserving code and links
- Making agent responses shorter and more reader-friendly

## Pros
- Works with Codex, Claude Code, and other tools supporting Agent Skills
- Defines a clear workflow: flag patterns, draft rewrite, compare claims, output final text
- Includes a rule against adding unsourced details like names, numbers, dates, or quotes
- Aims to preserve code, frontmatter, and link targets in file mode
- MIT-licensed; requires no separate service or paid API

## Cons
- **Not for bypassing AI detectors:** The project explicitly rejects this goal; the README notes detectors may still flag output as AI-written
- Output quality depends on the agent's underlying model; instructions don't guarantee factual accuracy or voice preservation
- The 26 patterns can reflect stylistic preferences; intentional dashes, repetition, or emphasis may be stripped unnecessarily
- Examples and language rules are English-centric; edits to Turkish text require careful review
- The "16/16 blind test" claim in the README is self-reported by the project; a small-sample result does not guarantee general effectiveness
- Applying it to human-written text can flatten the author's voice; it's safer to provide a style sample first and compare results

## Repo health
- **Data as of 2026-12-22:** Stars: **83,341** · Forks: **6,652** · Open issues/PRs: **9** · Last commit: **2026-12-19** · Latest release: **v5.0.2** (2026-12-19) · Last push: 2026-12-19 · Archived: no
- Assessment (2026-12-22): **active** — last commit and latest release v5.0.2 came out the same day, 19 December 2026 (2026-12-19); growth continues with 83k stars.

**Development history.** The [30 commits examined on the default branch](https://github.com/blader/humanizer/commits/897c4c2d4ba6af94e842382c0a1df9fea419e121/) span 4 distinct dates from 2026-12-13 through 2026-12-28. Of these, 10 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-28 · c19c808](https://github.com/blader/humanizer/commit/c19c8080e51ac8e33301095af1693a1607c22372) — 12 additions and 298 deletions across 7 files. The largest line changes were in `scripts/validate-package.py` and `tests/test_examples.py`.

- [2026-12-28 · 1cb8710](https://github.com/blader/humanizer/commit/1cb8710ed9e92a543d4c67579aa523e468d8584f) — 6 additions and 1 deletions across 2 files. Files touched — `CHANGELOG.md` and `.github/workflows/validate.yml`.

- [2026-12-22 · 4350cc1](https://github.com/blader/humanizer/commit/4350cc15847abefdf5300dd9db2dffe9a1d268a6) — 62 additions and 1 deletions across 3 files. The largest line changes were in `tests/test_examples.py` and `README.md`.

## Best practices

**Tracing the basis of an answer**

Give Humanizer two untouched paragraphs as examples of the voice to preserve. Choose an invariant fact, an opinion open to interpretation and a claim absent from the source. Expect exactness for the first, understandable reasoning for the second and acknowledgement of missing information for the third. A single score can overvalue fluent writing.

Move the opening paragraph to the end. If the assessment changes, examine which section drives it. Link changed claims to supporting sentences and leave unsupported details out of the next draft. Have two readers annotate independently before discussing disagreements. This keeps one score or one model response from carrying undue weight.

- **Turkish X post:** Provide a short sample of your own writing first; after editing, check that idioms, tone, and sentence rhythm are preserved.
- **Blog/announcement:** Specify the target audience and brand voice to keep; review problematic sections rather than rewriting everything blindly.
- **Technical text:** Run in file mode; verify commands, code, versions, numbers, and links against the source.
- **High-stakes content:** Diff the final text against the original; verify every added or removed claim.
- **Human writing:** Have it list patterns only first or test on a copy; never overwrite the original file directly.

**Worked example.** Mark sample size, uncertainty and direct quotations in a research paragraph. Changing “may be associated with” to “causes” alters the claim for fluency. Read both versions alongside a real paragraph by the author to evaluate vocabulary choices too.

Related source — [SKILL.md](https://github.com/blader/humanizer/blob/897c4c2d4ba6af94e842382c0a1df9fea419e121/SKILL.md).

**Scope.** We inspected [README.md](https://github.com/blader/humanizer/blob/897c4c2d4ba6af94e842382c0a1df9fea419e121/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CHANGELOG.md](https://github.com/blader/humanizer/blob/897c4c2d4ba6af94e842382c0a1df9fea419e121/CHANGELOG.md).

## Alternatives

- **[anti-slop](https://star-signal.winternai.workers.dev/en/repos/anti-slop/)** — Use one set of rules to flag generic patterns in both interface design and written copy.
- **[no-ai-slop](https://star-signal.winternai.workers.dev/en/repos/no-ai-slop/)** — Agent skill that strips 20+ AI writing clichés without flattening the author's voice.

## Verdict summary
- ✅ **Use:** If you want to make an AI draft clearer and less formulaic for human readers; review the output manually for Turkish text.
- ❌ **Skip:** If you want to bypass AI detectors, automatically "fix" human writing, or guarantee claim preservation without source verification.
