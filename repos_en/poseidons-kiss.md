# poseidons-kiss — A two-dimensional study of toilet splashback

**Repo:** https://github.com/noclipepe/poseidons-kiss · **Language:** Python · **License:** None — the repo has no license file

## What does it do?
This project uses a computer to look for a shape that reduces toilet splash. A two-dimensional simulation tested 54 bowl sections and 40 paper layouts over 2,568 drops. The best result used two connected sheets: splash fell in 115 of 150 trials.

The work has two questions. First a search changes the bowl floor and walls to lower high splashes. Second it lays one or two paper sheets on water. One sheet gives nearly equal good and bad outcomes, while two connected ones help more often. This difference belongs to one computer model, not every toilet.

The playful name hides a useful lesson about separating results. Drops used to find a design differ from drops used in final testing. Repeating with four compiler settings keeps the two-sheet result but changes one sheet's verdict, showing how small code choices can affect science-looking claims.

The search runs 888 simulations in part one and 1,680 in part two, comparing six familiar and 48 new bowls. High splashes with the best floor fall from 17 to 8 in 120 trials, but p is 0.09, so chance is not comfortably ruled out. The middle result hardly changes.

## Use cases
- Learn simple fluid simulation.
- Search design candidates automatically.
- Read an experiment critically.
- Find an idea for a physical test.
- Teach the difference between a discovery and final test with a real case.
- See whether another compiler option changes a simulation.
- Question the result when object mass or direction changes.

## Pros
- **Numbers are open:** trial counts and failed results are shared.
- **One sheet is not oversold:** 76 of 150 is described as close to a coin flip.
- **Records can be rechecked:** an outside reader found a symmetry problem in the same data.
- **Limits are stated:** the lack of a real toilet test is not hidden.
- **Final trials are separate:** a best shape meets 120 or 150 drops not used to choose it, rather than praising itself on one exam.
- **Raw numbers stay visible:** a 53% drop comes with 17 high splashes becoming 8, so small counts are clear.
- **Four builds were run:** the two-sheet result remains with other compiler settings while the unreliable one-sheet result is separated.
- **Outside review is accepted:** the repo leaves criticism of mass, drag and lift open instead of hiding it.

## Cons
- **There is no physical test:** the result does not prove the same rate in a real toilet.
- **The model is simple:** it is two-dimensional and leaves out surface tension and air.
- **Symmetry fails more than expected:** the high-splash result changes in 8 of 64 mirrored pairs ([#4](https://github.com/noclipepe/poseidons-kiss/issues/4)).
- **There is no license:** permission to redistribute code or use it in a product is not stated.
- **It was one day's work:** nothing changed after December 20, and an outside review item is open (#2).
- **A round shape is not every real object:** a 32 to 64 mm circle does not carry different mass, form or softness into water.
- **Plumbing was not checked:** lower splash does not prove two sheets suit pipes or paper use.
- **A bowl may not be makeable:** a narrow floor and flared walls need separate cleaning, access and ceramic tests.

## Repo health
- **Data as of 2026-12-30:** Stars: **148** · Forks: **10** · Open issues/PRs: **8** · Last commit: [2026-12-20](https://github.com/noclipepe/poseidons-kiss/commit/9c4248d94d42259cb5ef2a7fac4f95da7d5c60f5) · Latest release: none · Last push: 2026-12-20 · Archived: no · [GitHub](https://github.com/noclipepe/poseidons-kiss)
- Assessment (2026-12-30): **quiet** — opened on December 20, 2026 and last changed the same day. The documentation and items were reviewed; the simulation was not run.

## Best practices
- **Scenario:** Reading the result → **How to use:** Use 115/150 only for these simulation conditions.
- **Scenario:** Repeat test → **How to use:** Run the same drop from left and right and measure the difference.
- **Scenario:** Physical trial → **How to use:** Record at least 30 repeats with clean water and a safe object of fixed weight.
- **Scenario:** Teaching results → **How to use:** Put a range and test type beside 115/150 and 76/150. Do not claim that splash has disappeared.
- **Scenario:** New settings → **How to use:** Change mass and drop position separately. Altering both hides which one caused a difference.
- **Scenario:** Same start → **How to use:** Run left and right impacts with other seeds too. Eight of 64 pairs changed, so do not rely on one view.
- **Scenario:** Physical test → **How to use:** Use clean water, a washable target and a small non-biological object. Mark drops with one camera and ruler.
- **Scenario:** Publishing → **How to use:** Separate computer and physical results into two charts. Label the first as simulation when real tests are missing.
- **Scenario:** Code use → **How to use:** Tell a teammate there is no license. Build a new product with permission or your own code instead of copying.
- **Scenario:** Reading numbers → **How to use:** Write "8 instead of 17 in 120 trials" beside "53% less". Readers then see both the change and the small test.
- **Scenario:** Assumptions → **How to use:** Surface tension and fluid thickness are treated as unimportant. Do not copy that choice for tiny drops, where they may matter more.

## Alternatives
- **OpenFOAM** — If you need three dimensions and a more detailed fluid solution.
- **PySPH** — If you want to learn particle fluid methods in Python.
- **A real water test** — If you only want to know which paper layout works.
- **DualSPHysics** — If you will study 3D water with moving solid objects.
- **COMSOL** — If a lab needs surface tension and several phases checked against measurements.

## Verdict summary
- ✅ **Use:** If you want to learn design search with a simple simulation and the limits of its result.
- ❌ **Skip:** If you need proven evidence about health, a product or physical splash.
