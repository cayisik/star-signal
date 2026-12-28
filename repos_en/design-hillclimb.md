# design-hillclimb — An agent skill for evaluating UI edits with independent model scores

**Repo:** https://github.com/amElnagdy/design-hillclimb · **Language:** JavaScript · **License:** MIT

## What does it do?
A coding agent captures one screen. Models from other providers review the brief and screenshots. The agent edits the interface from their feedback and reverts changes that lose points.

## Use cases
- Review visual hierarchy in a pricing table.
- Compare layouts on a settings screen.

## Pros
- Judges cannot see one another’s scores.
- Council review reports findings without editing files.

## Cons
- Three judges use 30 calls for the baseline and four rounds before extra checks.
- Screenshots cannot measure keyboard usability and can expose sensitive data to external models.

## Repo health
- **Data as of 2026-12-28:** Stars: **263** · Forks: **22** · Open issues/PRs: **1** · Last commit: [2026-12-12](https://github.com/amElnagdy/design-hillclimb/commit/b339976333ea47fb85fc8483bb823443a765912c) · Latest release: none · Last push: 2026-12-12 · Archived: no · [GitHub](https://github.com/amElnagdy/design-hillclimb)
- Assessment (2026-12-28): Recent commits. An open discussion covers the risk of screenshot text influencing judges.

## Best practices
- **Scenario:** Comparison → **How to use:** Keep fixture data and viewport size fixed across rounds.
- **Scenario:** Final check → **How to use:** Complete the winning form using only the keyboard and test error messages.

## Alternatives
- **Chromatic** — visual diff review.
- **axe-core** — automated accessibility checks.

## Verdict summary
- ✅ **Use:** If you want several models to critique and refine one screen.
- ❌ **Skip:** If screenshots must stay private or you need real user measurements.
