# P-Accept — a manuscript review tool that compares drafts with accepted papers

**Repo:** https://github.com/mikutyan4/P-Accept · **Language:** Python · **License:** MIT

## What does it do?
By default, P-Accept selects ten related papers accepted at the target conference the previous year. It removes identifying details, shuffles the draft into that set and estimates acceptance probability from the ranking.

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

## Best practices
- **Scenario:** Preflight → **How to use:** Check that formulas appear correctly in the preview.
- **Scenario:** Topic fit → **How to use:** Count how many comparison papers address the same problem.
- **Scenario:** Revision → **How to use:** Check each experimental criticism against the relevant table.

## Alternatives
- **OpenReview** — to inspect published peer reviews directly.
- **Semantic Scholar** — to select related work manually.

## Verdict summary
- ✅ **Use:** If you want comparative feedback to improve a draft before submission.
- ❌ **Skip:** If you need a definitive decision or independent expert review.
