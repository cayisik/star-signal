# InSpatio-R2S2R — Testing simulation transfer on a dual-arm robot

**Repo:** https://github.com/inspatio/InSpatio-R2S2R · **Language:** Python · **License:** Apache-2.0

## What does it do?
InSpatio-R2S2R is a research project that shares the process of training a robot in simulation and testing it at a real table. The team rebuilt a workspace digitally and had a dual-arm PiPER put products in a basket. No real-robot demonstrations of the target task were used. Code, objects, data and results for three methods can be studied.

There are four stages. A real table is built in simulation from measurements or phone photos, then checked for collisions and balance. The same robot movement is rendered again with other light and materials while its action label stays fixed. Finally, a trained method works at the real table with an operator watching.

The three methods think differently. π0.5 makes actions from images and language. INTACT also uses how actions change the world. Code-as-Policy is a Python controller written by an agent in MuJoCo and needs no model training for the task. Seeing all three at one table teaches more than one method's promotional video.

## Use cases
- Research transfer from simulation to reality.
- Produce synthetic data for pick and place.
- See how light or new objects reduce success.
- Run a small robot trial in MuJoCo.
- Study synthetic variety when few real examples exist.
- Reuse object models in another pick-and-place experiment.
- Compare an agent-written controller with learned models.

## Pros
- **Failure is visible too:** normal, changed-light and new-object results are separate.
- **Three approaches** are compared on the same task.
- **1,218 objects** and data in LeRobot format.
- **A desktop example:** start with MuJoCo without a full lab; the license is Apache 2.0.
- **Data is described in detail:** 4,400 demonstrations cover 22 products, three cameras, 20 Hz and 14 joint values, helping you check fit early.
- **The variety mix is stated:** 30% stays close to the calibrated look and 70% changes light and materials.
- **Trial counts are visible:** 81/88 beside a percentage shows how small the evidence may be.
- **You can start without training:** validate and score the ready Python controller in MuJoCo before expensive work.

## Cons
- **Not a general robot solution:** physical tests cover one station and a supervised task.
- **Success can fall in new conditions:** INTACT dropped to 43.2% with changed light and 50% on new objects.
- **A fragmented setup:** simulation, collection, training and robot use need different Python environments.
- **Physical safety is yours:** do not run it on a robot without an emergency stop and controlled space.
- **Maintenance soon stopped:** it opened December 14 and last changed the next day, with no release.
- **"No target demonstrations" has limits:** station measuring, robot setup and operator work were still needed.
- **Success has one meaning:** a product in the basket counts. Time, damage, a poor grip and operator effort need separate checks.
- **Hardware settings do not simply move:** another arm, gripper, camera or table height needs more than a new image size.
- **Software is heavy:** Isaac Sim, Isaac Lab, ROS 2 and training use separate Python versions; forcing them together may fail.

## Repo health
- **Data as of 2026-12-30:** Stars: **378** · Forks: **5** · Open issues/PRs: **0** · Last commit: [2026-12-15](https://github.com/inspatio/InSpatio-R2S2R/commit/4a076bbc238db27791240d719d78ae33aec5048a) · Latest release: none · Last push: 2026-12-15 · Archived: no · [GitHub](https://github.com/inspatio/InSpatio-R2S2R)
- Assessment (2026-12-30): **quiet research release** — The documentation and result tables were reviewed. No simulation or physical robot was run.

## Best practices
- **Scenario:** First try → **How to use:** Run only the MuJoCo quickstart, then verify the 32 paper objects.
- **Scenario:** Reading results → **How to use:** Give rates such as 80% with trial counts; the new-object test has only 40.
- **Scenario:** Real robot → **How to use:** Lower the speed, start with an empty object and keep an operator at the emergency stop.
- **Scenario:** Desktop start → **How to use:** Run `code-policy validate` first. If it works, evaluate it and match each failed object with video.
- **Scenario:** Data check → **How to use:** Inspect 20 random episodes to confirm three cameras show one moment and actions belong to the right arm.
- **Scenario:** Comparing → **How to use:** Test new methods under changed light and unseen products, not only known items. Give all methods the same starts.
- **Scenario:** Real station → **How to use:** Limit motor force and workspace on day one and run the gripper empty. Physically test stopping when a hand enters.
- **Scenario:** Failure record → **How to use:** Label not seen, not reached, not gripped, dropped and wrong item separately. One success rate does not reveal the next repair.
- **Scenario:** Resource plan → **How to use:** Use 32 paper objects before downloading 1,218. Check disk, license and collision shape quality, then expand.

## Alternatives
- **robosuite** — If you want standard robot tasks and simulation.
- **Isaac Lab** — If you will run large parallel robot training.
- **LeRobot** — If you will start robot learning from real demonstrations.
- **ManiSkill** — If you will compare ready pick-and-place tasks in parallel simulation.
- **RoboCasa** — If you need robot data for more varied home tasks such as kitchens.

## Verdict summary
- ✅ **Use:** If you want to study, with numbers, the limits of moving from simulation to a real robot.
- ❌ **Skip:** If you expect an unsupervised production robot, one installation, or high success on every object.
