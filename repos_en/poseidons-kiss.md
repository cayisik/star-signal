# poseidons-kiss — A two-dimensional study of toilet splashback

**Repo:** https://github.com/noclipepe/poseidons-kiss · **Language:** Python · **License:** Unspecified

## What does it do?
The study examines 54 bowl geometries and 40 paper layouts across 2,568 simulated drops. In the model, two connected sheets reduce splash height relative to no paper in 115 of 150 trials.

## Use cases
- Demonstrate fluid motion in class.
- Compare bowl shapes.
- Study paper placement.
- Investigate compiler sensitivity.

## Pros
- Code accompanies the data.
- Films show matching drops side by side.
- Four compiler configurations were tested.
- Community review questions the motion assumption.

## Cons
- The 2D model omits air and surface tension.
- Paper neither absorbs water nor tears.
- The projectile follows a prescribed path.
- No physical validation or grid convergence study is provided.

## Repo health
- **Data as of 2026-12-28:** Stars: **144** · Forks: **10** · Open issues/PRs: **8** · Last commit: [2026-12-20](https://github.com/noclipepe/poseidons-kiss/commit/9c4248d94d42259cb5ef2a7fac4f95da7d5c60f5) · Latest release: none · Last push: 2026-12-20 · Archived: no · [GitHub](https://github.com/noclipepe/poseidons-kiss)
- Assessment (2026-12-28): Recently updated. Clarify licensing before reuse.

## Best practices
- **Scenario:** Control → **How to use:** Compare the same drop with and without paper.
- **Scenario:** Sensitivity → **How to use:** Compare the single-sheet result across four builds.
- **Scenario:** Distribution → **How to use:** Report the median and high splash count separately.

## Alternatives
- **OpenFOAM** — For building a three-dimensional flow model.
- **Physical experiment** — For measuring how real paper wets.

## Verdict summary
- ✅ **Use:** If you want to examine how assumptions shape results.
- ❌ **Skip:** If you need validated real-world product performance.
