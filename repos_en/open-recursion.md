# open-recursion — auditing improvement claims in experiments

**Repo:** https://github.com/DeepNeuron/open-recursion · **Language:** Python · **License:** Apache-2.0

## What does it do?
Open Recursion connects AI research claims to experimental records. In its example, 56 of 80 completed trials succeed. Counting the 20 timeouts required by the plan brings the success rate down from 70% to 56%.

## Use cases
- Review a benchmark report.
- Compare two independent reviews.

## Pros
- Change scoring rules in the browser.
- Check whether a reviewed file subsequently changed.

## Cons
- Missing trial records leave uncertainty.
- Recursive intelligence is a research goal. The tools do not demonstrate that capability.

## Repo health
- Last commit: [2026-12-27](https://github.com/DeepNeuron/open-recursion/commit/0bf8813c26786049435820a24995ce3471f471bc) · Stars: **321** · Forks: 58 · Open issues/PRs: 4 · Latest release: none
- Assessment (2026-12-28): Active research repository with no published release yet.

## Best practices
- **Scenario:** Reporting → **How to use:** Distinguish a six-point gain over 50% from a 12% relative gain.
- **Scenario:** Review → **How to use:** Match reviewers’ timeout decisions by trial ID.

## Alternatives
- **MLflow** — for experiment tracking.
- **DVC** — for dataset versioning.

## Verdict summary
- ✅ **Use:** If you want to show how scoring choices change a claim.
- ❌ **Skip:** If you need a turnkey training platform.
