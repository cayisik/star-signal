# Last-Drop — a playful physics joke that shows, via a fluid simulation on 1,000 virtual men, why the last drop stays put — with a patch, a game and regression tests for boxers

**Repo:** https://github.com/1kleos1/Last-Drop · **Language:** Python · **License:** MIT

## What does it do?
Last-Drop is a humour-meets-physics project that shows why post-toilet dribble ("the last drop") does not clear with shaking, using a fluid simulation of residue in a U-bend (the urethral bend) on 1,000 virtual men. The C++ solver computes that eight shakes leave 867 men wet while two sweeps (the "sweep" move in the solver) leave 347; a 40° forward bow ("the Gentleman") gets the count down to 11. The same code ships as a browser game, a daily-man challenge, a short film and boxers regression tests.

## Use cases
- Fun/viral sharing: play in the browser, learn which type you are ("I am The Shaker"), share the one-try daily challenge
- A teaching physics example: the gravity trap in a U-bend, and how pressure and starting position decide the outcome
- A funny-but-serious medical pointer: the sweep's real name is urethral milking, given with NHS/NICE sources
- Playing with open data: every simulated trip lives in `data/`, and the 20,754-simulation `study` output can be rerun yourself
- Quick terminal trials: `./lastdrop --shake 100`, `--sweep 2 --shake 3`, `--type gentleman`, `--man 42 --sweep 1`
- A verification exercise: the parity test (`node tests/parity.mjs`) checks that the game and the study give the same answer

## Pros
- Honest limits: no real men were tested, the pipe is assumed stiff and always open, crowd estimates and a "87% wet is not how common this is" warning are stated plainly in the README
- Auditable numbers: `python3 -m unittest discover tests -v` runs the boxer tests and page numbers, and `./study out` reproduces 20,754 simulations in about 10 minutes
- Real medical anchoring: the NHS RDaSH one-pager, the NICE QS45 quality statement and a 1997 trial on 49 men (pelvic floor exercises) are cited with sources
- Almost no install: the game runs on GitHub Pages, and the solver only needs a C++17 compiler (WSL recommended on Windows)
- MIT-licensed code, fonts under their own open licences listed separately, and all data and the film are in the repo
- 392 stars in five days from a single author — high reach (14 million views on X in a little over a day, per the README)

## Cons
- GitHub reads the licence as NOASSERTION: the LICENSE file is MIT, but GitHub does not classify it as MIT, and the fonts/media licences need separate checking
- Single developer, 1 fork: created December 22, last commit December 25; pace and maintenance rest on one person, and there has never been a release tag
- Not medical advice: the project's own framing is "a physics joke with real physics in it" — the bow/sweep move is proposed without a human trial, so symptoms still mean seeing a doctor
- A crude model: the pipe is always open and stiff, shake amplitude reaching the bend is capped at an assumed 20%, muscle-strength distribution is the author's guess, and below ~80% pressure the sweep does almost nothing
- No releases, no packages: installation means building with `make` (WSL smell on Windows), and if the hosted game lags the repo there is drift risk
- Virality can masquerade as maturity: the star count may measure one day of X momentum rather than lasting technical quality

## Repo health
- **Data as of 2026-12-27:** Stars: **392** · Forks: **1** · Open issues: **0** · Last commit: [2026-12-25](https://github.com/1kleos1/Last-Drop/commit/1e1f2e876973192399bc322c7b796d5b749b3387) · Latest release: none · Last push: 2026-12-25 · Archived: no · [GitHub](https://github.com/1kleos1/Last-Drop)
- Assessment (2026-12-27): **active but very young and single-handed** — created December 22, last commit December 25; viral momentum is high, but permanence rests on one developer and no release has ever shipped.

## Best practices
- **Scenario:** You want to verify a number on the page → **How to use:** After `make`, compare `./lastdrop --shake 100` and `--sweep 2 --shake 3` output with the README table, then run the regression tests with `python3 -m unittest discover tests -v`
- **Scenario:** Sharing the game with a friend → **How to use:** Use the daily challenge (`#daily`) as a one-shot bet; post the copy-paste result text with your own shake/sweep counts
- **Scenario:** You will actually try the sweep technique → **How to use:** Read the NHS one-pager and NICE QS45 first; do not treat the "three fingers back" rule as a human-trial result, and see a doctor if there is burning, blood or pain
- **Scenario:** Changing the model for your own study → **How to use:** Base yourself on the trips in `data/`, challenge the parameter assumptions (muscle strength, 20% anchor) against `docs/MODEL.md`, and rerun the full 20,754 runs with `./study out`
- **Scenario:** You want the charts' sources → **How to use:** Install the pip dependencies and run `python3 figures/make.py` to redraw them; check the font licences separately under `figures/fonts`

## Alternatives
- **NHS RDaSH urethral-milking guidance** — if you want the real, clinically approved technique steps; no simulation needed
- **NICE QS45 quality statement** — if you want to see "should be taught" in England's official health guidance and the trial behind it
- **Pelvic floor exercises (the 1997 trial and follow-up literature)** — if you want the long-term fix; the sweep empties the buffer, the exercises train the muscle
- **General SPH/fluid-box simulations (e.g. OpenFOAM tutorials)** — if you want to take the U-bend physics seriously and build your own geometry; trade-off is no joke or game layer

## Verdict summary
- ✅ **Use:** If you want to watch and play a funny-looking physics joke that opens its numbers to audit, see the real NHS/NICE-backed technique, and rerun the simulation with your own parameters.
- ❌ **Skip:** If you would treat this as medical evidence or treatment advice; if you need a mature, multi-contributor project with releases; or if you cannot accept single-person maintenance risk after a viral spike.
