# InSpatio-R2S2R — Testing simulation transfer on a dual-arm robot

**Repo:** https://github.com/inspatio/InSpatio-R2S2R · **Language:** Python · **License:** Apache-2.0

## What does it do?
InSpatio-R2S2R is a research project that shares the process of training a robot in simulation and testing it at a real table. The team rebuilt a workspace digitally and had a dual-arm PiPER put products in a basket. No real-robot demonstrations of the target task were used. Code, objects, data and results for three methods can be studied.

## Use cases
- Research transfer from simulation to reality.
- Produce synthetic data for pick and place.
- See how light or new objects reduce success.
- Run a small robot trial in MuJoCo.

## Pros
- **Failure is visible too:** normal, changed-light and new-object results are separate.
- **Three approaches** are compared on the same task.
- **1,218 objects** and data in LeRobot format.
- **A desktop example:** start with MuJoCo without a full lab; the license is Apache 2.0.

## Cons
- **Not a general robot solution:** physical tests cover one station and a supervised task.
- **Success can fall in new conditions:** INTACT dropped to 43.2% with changed light and 50% on new objects.
- **A fragmented setup:** simulation, collection, training and robot use need different Python environments.
- **Physical safety is yours:** do not run it on a robot without an emergency stop and controlled space.
- **Maintenance soon stopped:** it opened December 14 and last changed the next day, with no release.

## Repo health
- **Data as of 2026-12-30:** Stars: **378** · Forks: **5** · Open issues/PRs: **0** · Last commit: [2026-12-15](https://github.com/inspatio/InSpatio-R2S2R/commit/4a076bbc238db27791240d719d78ae33aec5048a) · Latest release: none · Last push: 2026-12-15 · Archived: no · [GitHub](https://github.com/inspatio/InSpatio-R2S2R)
- Assessment (2026-12-30): **quiet research release** — The documentation and result tables were reviewed. No simulation or physical robot was run.

## Best practices
- **Scenario:** First try → **How to use:** Run only the MuJoCo quickstart, then verify the 32 paper objects.
- **Scenario:** Reading results → **How to use:** Give rates such as 80% with trial counts; the new-object test has only 40.
- **Scenario:** Real robot → **How to use:** Lower the speed, start with an empty object and keep an operator at the emergency stop.

## Alternatives
- **robosuite** — If you want standard robot tasks and simulation.
- **Isaac Lab** — If you will run large parallel robot training.
- **LeRobot** — If you will start robot learning from real demonstrations.

## Verdict summary
- ✅ **Use:** If you want to study, with numbers, the limits of moving from simulation to a real robot.
- ❌ **Skip:** If you expect an unsupervised production robot, one installation, or high success on every object.
