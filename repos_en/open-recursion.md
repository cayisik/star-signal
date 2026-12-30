# open-recursion — auditing improvement claims in experiments

**Repo:** https://github.com/DeepNeuron/open-recursion · **Language:** Python · **License:** Apache-2.0

## What does it do?
Open Recursion is an open initiative that tries to check AI research claims against experiment records. Its example shows which trials were omitted from a "40 percent improvement" claim. Treating timeouts as failures can change the result. Research principles, interactive calculations and broad ambitions share the repo; it is not a self-improving intelligence system.

Reading the repo as two parts helps. One is a usable small audit: how many trials were planned, how many returned and how failures counted. The other contains long-term ideas about intelligence, governance and people. Reading its large goal does not mean a superintelligent system exists.

The sample is simple. If 20 of 100 trials time out, counting 56 successes among 80 remaining gives 70%. If the plan calls timeouts failures, the rate is 56%. One dataset can support two headlines for this reason.

## Use cases
- Question missing trials in a benchmark.
- Teach relative and absolute improvement.
- Compare decisions by two evaluators.
- Publish results with traceable records.
- Compare a company claim of percent growth with trial counts.
- Teach that two people agreeing is not a new measurement.
- Find a success moment frame by frame in a recorded game.

## Pros
- **A concrete example:** change a scoring rule and see the result move.
- **Local browser trials** are possible.
- **It makes room for negative results;** uncertainty and dissent are stated principles.
- **Community contributions and Apache 2.0** licensing.
- **Small demos stay in the browser:** change one assumption in shipping, price and formula examples and see the result locally.
- **It says when nothing ran:** the Craftax replay is clearly a recording with random or scripted actions, not a model run.
- **One skill stands alone:** add `claim-audit` without installing the full philosophy material.
- **Another data path exists:** a separate service can check the timeout example from BigQuery.

## Cons
- **The large goal is not achieved:** the project calls superintelligence a contested long-term aim.
- **The scope is scattered:** philosophy, experiments, governance and tools share a repo, making entry hard.
- **Record integrity does not guarantee truth:** wrong or incomplete source data can be stored neatly.
- **Some demos run no model:** actions in the Craftax example are random or scripted.
- **There is no ready audit standard:** a research team must define rules in advance.
- **A correct sample does not prove a report:** data source, chosen users or measurement may still be wrong.
- **Long terms hide technical work:** a new person can meet broad vision before finding the small Python check.
- **It does not research alone:** the project calls itself a foundation and documentation phase, not an autonomous system.
- **Open contributions vary:** mathematics, philosophy and Sudoku share a list; check which passed independent review one by one.

## Repo health
- **Data as of 2026-12-30:** Stars: **323** · Forks: **61** · Open issues/PRs: **7** · Last commit: [2026-12-30](https://github.com/DeepNeuron/open-recursion/commit/f5574146dc0473eeeccf1494fc7fb4c251ef277f) · Latest release: none · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/DeepNeuron/open-recursion)
- Assessment (2026-12-30): **active community project** — opened on December 9, 2026 with no release and many research PRs waiting. The documentation was reviewed; not every experiment was verified.

## Best practices
- **Scenario:** Reading a report → **How to use:** Put every planned trial in the denominator and do not hide timeouts or errors.
- **Scenario:** Comparison → **How to use:** Show absolute gain, relative gain and confidence interval together.
- **Scenario:** Contributing → **How to use:** Choose one claim and raw data and have it reviewed apart from broad philosophy.
- **Scenario:** Plan first → **How to use:** Write trials, timeout, stopping rule and success score before running. Do not change the denominator when results arrive.
- **Scenario:** Company report → **How to use:** Show raw 50/100 and 70/100 beside "40% better". Explain both 20 percentage points and relative growth.
- **Scenario:** Missing record → **How to use:** Do not remove work that never returned. List network failure, model error and user stop separately.
- **Scenario:** Second review → **How to use:** Separate two people reading one output from repeating the experiment. The first is agreement, the second new evidence.
- **Scenario:** Privacy → **How to use:** Remove customer names before using your report in the local page. With BigQuery, check which rows leave with the account owner.
- **Scenario:** Contributing → **How to use:** Send one calculation, raw table and expected answer. New broad principles may distract from a scoring repair.

## Alternatives
- **MLflow** — If you want to record your own model experiments.
- **DVC** — If you will version data and results.
- **OpenML** — If you want shared tasks and experiment comparisons.
- **Quarto** — If you want experiment, code and report in a repeatable document.
- **Great Expectations** — If you will check missing and wrong table values before reporting.

## Verdict summary
- ✅ **Use:** If you want to teach or study how missing trials and scoring affect research claims.
- ❌ **Skip:** If you want working superintelligence, ready model training or a binding audit certificate.
