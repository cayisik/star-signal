# poseidons-kiss — A two-dimensional study of toilet splashback

**Repo:** https://github.com/noclipepe/poseidons-kiss · **Language:** Python · **License:** None — the repo has no license file

## What does it do?
This project uses a computer to look for a shape that reduces toilet splash. A two-dimensional simulation tested 54 bowl sections and 40 paper layouts over 2,568 drops. The best result used two connected sheets: splash fell in 115 of 150 trials.

## Use cases
- Learn simple fluid simulation.
- Search design candidates automatically.
- Read an experiment critically.
- Find an idea for a physical test.

## Pros
- **Numbers are open:** trial counts and failed results are shared.
- **One sheet is not oversold:** 76 of 150 is described as close to a coin flip.
- **Records can be rechecked:** an outside reader found a symmetry problem in the same data.
- **Limits are stated:** the lack of a real toilet test is not hidden.

## Cons
- **There is no physical test:** the result does not prove the same rate in a real toilet.
- **The model is simple:** it is two-dimensional and leaves out surface tension and air.
- **Symmetry fails more than expected:** the high-splash result changes in 8 of 64 mirrored pairs ([#4](https://github.com/noclipepe/poseidons-kiss/issues/4)).
- **There is no license:** permission to redistribute code or use it in a product is not stated.
- **It was one day's work:** nothing changed after December 20, and an outside review item is open (#2).

## Repo health
- **Data as of 2026-12-30:** Stars: **148** · Forks: **10** · Open issues/PRs: **8** · Last commit: [2026-12-20](https://github.com/noclipepe/poseidons-kiss/commit/9c4248d94d42259cb5ef2a7fac4f95da7d5c60f5) · Latest release: none · Last push: 2026-12-20 · Archived: no · [GitHub](https://github.com/noclipepe/poseidons-kiss)
- Assessment (2026-12-30): **quiet** — opened on December 20, 2026 and last changed the same day. The documentation and items were reviewed; the simulation was not run.

## Best practices
- **Scenario:** Reading the result → **How to use:** Use 115/150 only for these simulation conditions.
- **Scenario:** Repeat test → **How to use:** Run the same drop from left and right and measure the difference.
- **Scenario:** Physical trial → **How to use:** Record at least 30 repeats with clean water and a safe object of fixed weight.

## Alternatives
- **OpenFOAM** — If you need three dimensions and a more detailed fluid solution.
- **PySPH** — If you want to learn particle fluid methods in Python.
- **A real water test** — If you only want to know which paper layout works.

## Verdict summary
- ✅ **Use:** If you want to learn design search with a simple simulation and the limits of its result.
- ❌ **Skip:** If you need proven evidence about health, a product or physical splash.
