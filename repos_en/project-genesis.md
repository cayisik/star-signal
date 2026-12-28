# project-genesis — an artificial-life research platform built around a GPT-ADA creator, letting DNA-carrying organisms evolve in three universes watched in a 3D observatory

**Repo:** https://github.com/startvoyager/project-genesis · **Language:** JavaScript · **License:** none

## What does it do?
Project Genesis is an artificial life platform built around a single creator intelligence (GPT-ADA): the creator layer proposes a universe's physical laws and initial conditions, and the ADA Universe Engine turns those laws into reproducible simulations. In three universes — Eden, Abyss and Exogenesis — organisms carrying inheritable DNA consume energy, hunt, form schools, reproduce, mutate and die; the results and bodies become an Observatory through the morphogenesis and 3D visualisation pipeline. Archived numerical studies and live browser views aim to show evolution emerging without a predetermined script.

## Use cases
- Testing artificial-life/evolution questions: where hunting appears, whether hunted animals flock or flee, whether a law or an accident changes history more
- Flying through 3D universes in the browser: time speed-up/rewind in the Observatory, selecting an animal to read its genome, and the live evolution viewer
- Cinematic and printable outputs: universe films, organism GLB/STL models, Blender scene files (`.blend`)
- Having universes designed by the creator loop: round-by-round universe proposals with 23 laws and life-index feedback, tracking one-sentence falsifiable predictions
- Watching neural brains evolve: 80-weight networks (Minds) and the signalling experiment (Voices) on the origins of fear and signals
- Reviewing reproducible evidence: JSON evidence from archived studies run over 32 worlds with frozen rules and fresh seeds

## Pros
- Honest experiment design: rules frozen before the archived runs, fresh seeds per question, and every result tied to an evidence file in the five-questions table
- A measurable "life index": one 0–100 number from survival, food web, lineages, variety and schooling; improvement from 55 to 92 on held-out seeds is reported
- Negative results kept: no flocking and no evolved signalling are stated as plainly as positive ones, checked against hand-wired controls
- Live in the browser: the Observatory and Minds pages run the same code and grow bodies from genomes on your machine, no install wait
- Strong reproducibility claim: the engine verification suite reproduces the earlier world draw-for-draw at the frozen reference laws
- 289 stars and 26 forks in three days; engine verification visible via CI badges

## Cons
- No licence: there is no LICENSE file in the repo — you have no legal basis to copy, embed or redistribute the code, and that alone blocks many uses
- Very young and single-handed: created December 24 with 1 contributor; there is a push today (December 27), but pace and maintenance rest entirely on one person and no release tag exists
- The GPT-ADA runtime is not in the repo: the creator loop needs an authenticated Responses-compatible endpoint, a model identifier and an API key; without that access you cannot replicate the "creator" part exactly
- Spectacle risk: the README is lavish and cinematic; some scientific claims are separated as "model-attributed" results, and there is no independent peer review
- Dependency and scale weight: the Blender pipeline, GLB/STL production and long cinematic recordings are heavy assets, and figures like 4,000+ generations are sensitive to seed and rule freezing
- The "creator" distinction blurs: GPT-ADA proposes laws but the engines execute them; the visual richness of the three universes can obscure that split, so readers must separate scientific claim from presentation

## Repo health
- **Data as of 2026-12-27:** Stars: **289** · Forks: **26** · Open issues: **0** · Last commit: [2026-12-27](https://github.com/startvoyager/project-genesis/commit/3340e3dd509ee512b812aabed7f90a8f01149f7c) · Latest release: none · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/startvoyager/project-genesis)
- Assessment (2026-12-27): **active but very young and single-handed** — created December 24 with a commit on December 27; no licence and one contributor make permanence uncertain despite the three-day pace.

## Best practices
- **Scenario:** You want to poke around your own universe in the Observatory → **How to use:** Start from a pre-evolved 6,000-tick universe, speed up time, select an animal and read its genome; remember the film is not a recording — the same code grows bodies on your machine
- **Scenario:** You want to test one of the five questions → **How to use:** Read the method in `docs/WORLD_EXPERIMENTS.md` and the matching `evidence/simulation3d/*.json` first, then rerun with the same frozen rules and fresh seeds
- **Scenario:** You want to run the GPT-ADA loop → **How to use:** First run `node ada/create.mjs --packet` to see exactly what the model sees, then supply endpoint/model/key via environment; verify model output is treated as data and never executed
- **Scenario:** You want to use organisms in 3D → **How to use:** Take the GLB/STL files under `assets/models`, noting each body grows from 24 genes (19 body + 5 steering) and evolved bodies come from archived descendants through the same pipeline
- **Scenario:** You want to take a negative result seriously → **How to use:** Read the signalling (Voices) and flocking outcomes as "the instrument could have seen it, and didn't"; note the hand-wired 0.5 controls and the need for group-level selection

## Alternatives
- **NetLogo** — if you want a mature, documented agent-based modelling environment used for years; trade-off is no live film/visualisation spectacle
- **Mesa (Python)** — if you want to build and test your own evolution/agent model in code; no 3D morphogenesis pipeline
- **The Avida/Tierra tradition** — if you want the classic digital-evolution platforms and peer-reviewed literature; do not expect cinematic universe presentation
- **GAMA Platform** — if you want multi-agent geographic/social simulations with visualisation; no GPT-ADA creator layer

## Verdict summary
- ✅ **Use:** If you want to watch live evolution in the browser, inspect the evidence behind the five questions and the frozen-rule experiments, and study the creator-loop idea.
- ❌ **Skip:** If you want to embed or redistribute code from an unlicensed repo; if you need independently peer-reviewed scientific evidence; or if you would carry this three-day, single-maintainer risk into production work.
