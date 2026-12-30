# problems-of-life — A research assistant that separates checked calculations from sourced claims

**Repo:** https://github.com/tinyhumansai/problems-of-life · **Language:** TypeScript · **License:** GPL-3.0

## What does it do?
Problems of Life lets an agent check calculations in a scientific question with the `totum` program. It splits the answer into checked calculation, sourced information and unknowns. Private work stays local; it can also help you send an answer to an open problem.

## Use cases
- Check the steps of a physics calculation.
- Search scientific papers and clinical records.
- Break a large question into small claims.
- Write an answer to an open formal problem.

## Pros
- **Separates the answer honestly:** calculations are not mixed with claims that only appear in a source.
- **Shows the failed line:** totum tells you which claim did not pass.
- **Research sources are connected:** Europe PMC, OpenAlex, arXiv and ClinicalTrials.gov can be searched.
- **Asks before sending:** a private notebook is not published by itself.

## Cons
- **Correct calculation can use wrong assumptions:** checking does not replace an experiment or medical advice.
- **Some published goals are reported wrong:** one has a counterexample using its own example ([#97](https://github.com/tinyhumansai/problems-of-life/issues/97)).
- **About 20 older problems cannot be proved:** fixed statements no longer fit after a version change (#76).
- **Be careful with crypto:** the repo recognizes a community token and plans a prediction market; new contracts are unaudited and not deployed.
- **GPL-3.0 has conditions:** check source-sharing duties before adding code to a distributed product.

## Repo health
- **Data as of 2026-12-30:** Stars: **34** · Forks: **57** · Open issues/PRs: **13** · Last commit: [2026-12-30](https://github.com/tinyhumansai/problems-of-life/commit/a534850aa1f4c90e9d481fddda85041e4fa37e73) · Latest release: none · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/tinyhumansai/problems-of-life)
- Assessment (2026-12-30): **active** — last changed on December 29, 2026, with no formal release. The documentation and items were reviewed; no problem was solved.

## Best practices
- **Scenario:** First question → **How to use:** Ask for a simple speed calculation whose answer you know and check units.
- **Scenario:** Research → **How to use:** Open the original paper for each important claim under `Sourced`.
- **Scenario:** Open problem → **How to use:** Search items for the goal ID before starting because its definition may be wrong.

## Alternatives
- **Lean** — If you will write formal mathematical proofs in a more mature system.
- **Jupyter** — If you want to inspect calculations and charts in your own code.
- **Zotero** — If collecting papers and managing references is enough.

## Verdict summary
- ✅ **Use:** If you want checked, sourced and unknown parts separated in a scientific answer.
- ❌ **Skip:** If you seek a medical decision, experimental proof or investment idea.
