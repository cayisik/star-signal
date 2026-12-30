# P-Accept — a manuscript review tool that compares drafts with accepted papers

**Repo:** https://github.com/mikutyan4/P-Accept · **Language:** Python · **License:** MIT

## What does it do?
By default, P-Accept selects ten related papers accepted at the target conference the previous year. It removes identifying details, shuffles the draft into that set and estimates acceptance probability from the ranking.

The data-source document distinguishes primary records from supplementary metadata. Blinding tests remove synthetic cues and detect deliberately introduced leaks. They cannot establish complete anonymization of arbitrary PDFs. Relevant files — [DATA_SOURCES.md](https://github.com/mikutyan4/P-Accept/blob/f947857460806b6e47db903321adbf8ef38fa016/DATA_SOURCES.md) and [tests/test_blind.py](https://github.com/mikutyan4/P-Accept/blob/f947857460806b6e47db903321adbf8ef38fa016/tests/test_blind.py).

**Setup.** See [pyproject.toml](https://github.com/mikutyan4/P-Accept/blob/f947857460806b6e47db903321adbf8ef38fa016/pyproject.toml) for the declared environment. Version constraint — `Python >=3.10`. The dependency list includes `pymupdf`, `pillow`, `numpy`, `scipy` and `scikit-learn`.

**Repository layout.** Of 351 files in the [inspected Git tree](https://github.com/mikutyan4/P-Accept/tree/f947857460806b6e47db903321adbf8ef38fa016), 13 sit at the root. Leading directories by file count include `tests/` (87), `src/` (50) and `figures/` (49). The most frequent extensions under `tests/` account for 87 `.py` files. 88 source files match test naming patterns, including [tests/test_blind.py](https://github.com/mikutyan4/P-Accept/blob/f947857460806b6e47db903321adbf8ef38fa016/tests/test_blind.py) and [tests/test_wizard.py](https://github.com/mikutyan4/P-Accept/blob/f947857460806b6e47db903321adbf8ef38fa016/tests/test_wizard.py). This counts files, not test cases or coverage. There is one GitHub Actions definition. See [.github/workflows/tests.yml](https://github.com/mikutyan4/P-Accept/blob/f947857460806b6e47db903321adbf8ef38fa016/.github/workflows/tests.yml) for triggers and runner environments.

Record the venue and year of the reference set. If experimental standards have changed, reconcile advice derived from older accepted work with the current call for papers.

Map each recommendation to a table or section before revising. Seek domain review where stronger wording lacks supporting evidence.

## Use cases
- Evaluate a draft before submitting to ICLR.
- Identify gaps in the experiments section.
- Discuss revision priorities with coauthors.

## Pros
- Uses real papers for comparison.
- The local interface opens PDF and Markdown drafts.
- You can inspect the draft and report side by side.

## Cons
- The relevance of selected papers affects ranking.
- Last year’s outcomes cannot guarantee new review decisions.
- A remote model may process the draft even with the local interface.

## Repo health
- **Data as of 2026-12-28:** Stars: **1,910** · Forks: **115** · Open issues/PRs: **7** · Last commit: [2026-12-28](https://github.com/mikutyan4/P-Accept/commit/e57971e214e00259765cd44bee59c7adf29bfc64) · Latest release: none · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/mikutyan4/P-Accept)
- Assessment (2026-12-27): active. The README describes v4.2 without a published GitHub release.

**Development history.** The [30 commits examined on the default branch](https://github.com/mikutyan4/P-Accept/commits/f947857460806b6e47db903321adbf8ef38fa016/) span 3 distinct dates from 2026-12-27 through 2026-12-29. Of these, 7 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-29 · 544b614](https://github.com/mikutyan4/P-Accept/commit/544b6141967ab6fd3d5f087c7b0952ac41bf0656) — 70 additions and 5 deletions across 2 files. Files touched — `tests/test_wrapped_bibliography.py` and `src/p_accept/blind.py`.

- [2026-12-28 · 32aed75](https://github.com/mikutyan4/P-Accept/commit/32aed756228dd29fd1cdd3b603bf76781b0f9c5c) — 205 additions and 69 deletions across 9 files. The largest line changes were in `tests/test_gui_backend.py` and `src/p_accept/gui/static/js/app.js`.

- [2026-12-28 · 59edfc7](https://github.com/mikutyan4/P-Accept/commit/59edfc7d04adefa69228e3a5803b12ac55df4e30) — 64 additions and 22 deletions across 2 files. Files touched — `src/p_accept/gui/files.py` and `tests/test_gui_backend.py`.

## Best practices

**Tracing the basis of an answer**

For P-Accept, compare a method name, dataset scope and a performance claim the draft never measured. Choose an invariant fact, an opinion open to interpretation and a claim absent from the source. Expect exactness for the first, understandable reasoning for the second and acknowledgement of missing information for the third. A single score can overvalue fluent writing.

The reported 0.723 AUC for ICLR 2025 is a ranking measure, not a 72.3 percent acceptance probability for an individual paper. When a score improves, separate added evidence and experimental corrections from purely stylistic revision.

- **Scenario:** Preflight → **How to use:** Check that formulas appear correctly in the preview.
- **Scenario:** Topic fit → **How to use:** Count how many comparison papers address the same problem.
- **Scenario:** Revision → **How to use:** Check each experimental criticism against the relevant table.

**Worked example.** Label appendices with letters in one copy and numbers in another. If the assessment changes with identical experiments and contributions, inspect parsing first. Wrapped references or appendix details may have entered the main body. Then repair a genuine omission such as an unexplained data split in the baseline. Comparing these two changes reveals what drives the score.

**Scope.** We inspected [README.md](https://github.com/mikutyan4/P-Accept/blob/f947857460806b6e47db903321adbf8ef38fa016/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CONTRIBUTING.md](https://github.com/mikutyan4/P-Accept/blob/f947857460806b6e47db903321adbf8ef38fa016/CONTRIBUTING.md).

## Alternatives
Semantic Scholar helps assemble a comparison set. OpenReview exposes reviewers' reasoning. Use P-Accept to prioritize reading and compare divergent reviewer judgments before relying on a score.

- **OpenReview** — to inspect published peer reviews directly.
- **Semantic Scholar** — to select related work manually.

## Verdict summary
- ✅ **Use:** If you want comparative feedback to improve a draft before submission.
- ❌ **Skip:** If you need a definitive decision or independent expert review.
