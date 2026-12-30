# problems-of-life — A research assistant that separates checked calculations from sourced claims

**Repo:** https://github.com/tinyhumansai/problems-of-life · **Language:** TypeScript · **License:** GPL-3.0

## What does it do?
Problems of Life lets an agent check calculations in a scientific question with the `totum` program. It splits the answer into checked calculation, sourced information and unknowns. Private work stays local; it can also help you send an answer to an open problem.

Take one question: "I had two beers. When will my blood alcohol approach zero?" An agent splits it into sums, writes them in `totum` and checks them locally. `Checked` holds passed sums, `Sourced` paper facts and `Unknown` what nobody can say. With the wrong weight or drink amount, even a correct sum does not make you safe to drive.

Large topics work the same way. One program cannot prove "cure cancer"; it may check a small dose sum or one paper claim. Passing a part does not solve the full question. The project's most useful habit is stating this limit in the answer.

Setup needs uv or Python 3.9 with pipx, and a Claude Code plugin exists. Examples cover why alcohol falls at a steady rate, how nicotine pouches differ and how much lutetium-177 decays in 14 days. They are sums, not a promise that one person's body will behave the same.

## Use cases
- Check the steps of a physics calculation.
- Search scientific papers and clinical records.
- Break a large question into small claims.
- Write an answer to an open formal problem.
- Learn number relations in an alcohol or medicine formula.
- Separate a paper's claim from a checked calculation.
- Teach students that "we do not know" is also a result.

## Pros
- **Separates the answer honestly:** calculations are not mixed with claims that only appear in a source.
- **Shows the failed line:** totum tells you which claim did not pass.
- **Research sources are connected:** Europe PMC, OpenAlex, arXiv and ClinicalTrials.gov can be searched.
- **Asks before sending:** a private notebook is not published by itself.
- **Setup shows a plan:** `pol install` lists agents it will change and `pol doctor` names missing parts.
- **The example library is broad:** search 351 programs about nature instead of beginning from an empty file.
- **Refusal can teach:** an inexact power is rejected with a reason in one example instead of being silently rounded.
- **Work begins locally:** private notes and checked parts do not go to the site until you choose to send.

## Cons
- **Correct calculation can use wrong assumptions:** checking does not replace an experiment or medical advice.
- **Some published goals are reported wrong:** one has a counterexample using its own example ([#97](https://github.com/tinyhumansai/problems-of-life/issues/97)).
- **About 20 older problems cannot be proved:** fixed statements no longer fit after a version change (#76).
- **Be careful with crypto:** the repo recognizes a community token and plans a prediction market; new contracts are unaudited and not deployed.
- **GPL-3.0 has conditions:** check source-sharing duties before adding code to a distributed product.
- **Totum is a new language:** understanding a pass needs more study than an ordinary Python sum, with a smaller community for help.
- **Health questions may leave through an agent:** totum is local, but your agent provider may see the details.
- **A bounty is not a solution:** points, tokens or a large title do not show scientific value or a laboratory result.

## Repo health
- **Data as of 2026-12-30:** Stars: **34** · Forks: **57** · Open issues/PRs: **13** · Last commit: [2026-12-30](https://github.com/tinyhumansai/problems-of-life/commit/a534850aa1f4c90e9d481fddda85041e4fa37e73) · Latest release: none · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/tinyhumansai/problems-of-life)
- Assessment (2026-12-30): **active** — last changed on December 29, 2026, with no formal release. The documentation and items were reviewed; no problem was solved.

## Best practices
- **Scenario:** First question → **How to use:** Ask for a simple speed calculation whose answer you know and check units.
- **Scenario:** Research → **How to use:** Open the original paper for each important claim under `Sourced`.
- **Scenario:** Open problem → **How to use:** Search items for the goal ID before starting because its definition may be wrong.
- **Scenario:** Setup → **How to use:** Read the `pol install` plan, then run `pol doctor`. Stop if it would change an agent you did not choose.
- **Scenario:** Number source → **How to use:** Put a unit and source beside every value. Mixing milligrams and grams can make a clean but useless answer.
- **Scenario:** Health → **How to use:** Do not use it to take medicine, change treatment or drive. Bring it to a doctor only as a note for questions.
- **Scenario:** Counterexample → **How to use:** Give a known false sum too. If totum passes it, your claim may be weaker than you think.
- **Scenario:** Reading papers → **How to use:** Check method and participant count, not only the abstract. A link does not prove an agent understood the paper.
- **Scenario:** Publishing → **How to use:** Read your name, private notes and goal before a GitHub-signed answer leaves. Treat the submission as public.
- **Scenario:** Small start → **How to use:** Open an example, change one number and read which line is refused. Learn some totum before giving an agent a large question, or you may not know what a passed claim says.
- **Scenario:** Bounties and tokens → **How to use:** Keep token price separate from scientific value. Do not plan income around contracts that are not live.

## Alternatives
- **Lean** — If you will write formal mathematical proofs in a more mature system.
- **Jupyter** — If you want to inspect calculations and charts in your own code.
- **Zotero** — If collecting papers and managing references is enough.
- **Wolfram Alpha** — If quickly calculating a known formula with units is enough.
- **Elicit** — If you mainly find and compare papers rather than prove calculations.

## Verdict summary
- ✅ **Use:** If you want checked, sourced and unknown parts separated in a scientific answer.
- ❌ **Skip:** If you seek a medical decision, experimental proof or investment idea.
