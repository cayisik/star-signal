# InSpatio-R2S2R — Testing simulation transfer on a dual-arm robot

**Repo:** https://github.com/inspatio/InSpatio-R2S2R · **Language:** Python · **License:** Apache-2.0

## What does it do?
The team recreated a picking station in simulation and tested three control policies on the same PiPER robot. It measured how often each placed the product in a basket without real robot demonstrations of the target task.

## Use cases
- Inspect a workcell in MuJoCo.
- Generate synthetic trajectories.
- Measure sensitivity to lighting changes.
- Test grasping on unfamiliar objects.

## Pros
- π0.5, INTACT and a Python controller share a success criterion.
- The collection offers 1,218 objects.
- Trajectories use LeRobot v2.1.
- The report includes trial counts.

## Cons
- Physical tests cover one station.
- Only 40 physical trials cover unfamiliar objects.
- Held-out objects differ between simulation and hardware.
- An operator supervised physical trials.

## Repo health
- **Data as of 2026-12-28:** Stars: **373** · Forks: **5** · Open issues/PRs: **0** · Last commit: [2026-12-15](https://github.com/inspatio/InSpatio-R2S2R/commit/4a076bbc238db27791240d719d78ae33aec5048a) · Latest release: none · Last push: 2026-12-15 · Archived: no · [GitHub](https://github.com/inspatio/InSpatio-R2S2R)
- Assessment (2026-12-28): Active, with a report link added after the initial publication.

## Best practices
- **Scenario:** First setup → **How to use:** Fetch and verify the 32 paper objects first.
- **Scenario:** Scene validation → **How to use:** Check collisions before collecting trajectories.
- **Scenario:** Reporting → **How to use:** Separate π0.5’s 81/88 on familiar products from its 32/40 on unseen ones.

## Alternatives
- **robosuite** — for standard tasks across robot arms.
- **Isaac Lab** — for parallel reinforcement learning experiments.

## Verdict summary
- ✅ **Use:** If you want to examine how simulated policies perform on physical products.
- ❌ **Skip:** If you need a production system validated for unattended operation.
