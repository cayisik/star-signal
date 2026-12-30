# open-recursion — auditing improvement claims in experiments

**Repo:** https://github.com/DeepNeuron/open-recursion · **Language:** Python · **License:** Apache-2.0

## What does it do?
Open Recursion is an open initiative that tries to check AI research claims against experiment records. Its example shows which trials were omitted from a "40 percent improvement" claim. Treating timeouts as failures can change the result. Research principles, interactive calculations and broad ambitions share the repo; it is not a self-improving intelligence system.

## Use cases
- Question missing trials in a benchmark.
- Teach relative and absolute improvement.
- Compare decisions by two evaluators.
- Publish results with traceable records.

## Pros
- **A concrete example:** change a scoring rule and see the result move.
- **Local browser trials** are possible.
- **It makes room for negative results;** uncertainty and dissent are stated principles.
- **Community contributions and Apache 2.0** licensing.

## Cons
- **The large goal is not achieved:** the project calls superintelligence a contested long-term aim.
- **The scope is scattered:** philosophy, experiments, governance and tools share a repo, making entry hard.
- **Record integrity does not guarantee truth:** wrong or incomplete source data can be stored neatly.
- **Some demos run no model:** actions in the Craftax example are random or scripted.
- **There is no ready audit standard:** a research team must define rules in advance.

## Repo health
- **Data as of 2026-12-30:** Stars: **323** · Forks: **61** · Open issues/PRs: **7** · Last commit: [2026-12-30](https://github.com/DeepNeuron/open-recursion/commit/f5574146dc0473eeeccf1494fc7fb4c251ef277f) · Latest release: none · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/DeepNeuron/open-recursion)
- Assessment (2026-12-30): **active community project** — opened on December 9, 2026 with no release and many research PRs waiting. The documentation was reviewed; not every experiment was verified.

## Best practices
- **Scenario:** Reading a report → **How to use:** Put every planned trial in the denominator and do not hide timeouts or errors.
- **Scenario:** Comparison → **How to use:** Show absolute gain, relative gain and confidence interval together.
- **Scenario:** Contributing → **How to use:** Choose one claim and raw data and have it reviewed apart from broad philosophy.

## Alternatives
- **MLflow** — If you want to record your own model experiments.
- **DVC** — If you will version data and results.
- **OpenML** — If you want shared tasks and experiment comparisons.

## Verdict summary
- ✅ **Use:** If you want to teach or study how missing trials and scoring affect research claims.
- ❌ **Skip:** If you want working superintelligence, ready model training or a binding audit certificate.
