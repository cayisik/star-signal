# Harmonic Reasoning — openpi research code for updating robot actions as observations arrive

**Repo:** https://github.com/houlong-xiong/Harmonic-Reasoning · **Language:** Python · **License:** Apache-2.0

## What does it do?
Harmonic Reasoning trains a model to turn camera input and language instructions into actions. While the robot moves, the model processes new observations and updates upcoming steps.

## Use cases
- Train on dual-arm robot data.
- Measure the effect of camera latency.
- Refresh action plans at different rates.
- Compare against standard openpi on the same task.

## Pros
- Sensing and movement run in separate streams.
- Streams use the same model weights.
- Multiple workers can share one GPU.
- Includes training configurations for ALOHA and Acone.

## Cons
- Requires an NVIDIA GPU.
- Requires a manual Transformers patch.
- Asynchronous workers complicate latency diagnosis.
- This independent GEN-0-inspired implementation offers no guarantee of parity with the official model.

## Repo health
- **Data as of 2026-12-28:** Stars: **552** · Forks: **6** · Open issues/PRs: **0** · Last commit: [2026-12-23](https://github.com/houlong-xiong/Harmonic-Reasoning/commit/e7fad6c82ab7f6182faee17579b5ec255ea7ae16) · Latest release: none · Last push: 2026-12-23 · Archived: no · [GitHub](https://github.com/houlong-xiong/Harmonic-Reasoning)
- Assessment (2026-12-27): active research project with no packaged release yet.

## Best practices
- **Scenario:** Reproducible setup → **How to use:** Clone with submodules and apply the patch in a dedicated virtual environment.
- **Scenario:** ALOHA data → **How to use:** Run a small training trial with `pi05_harmonic_aloha`.
- **Scenario:** Latency test → **How to use:** Vary worker count on the same recording and measure observation-to-command time.

## Alternatives
- **openpi** — for baseline π₀ and π₀.₅ experiments.
- **LeRobot** — for collecting and replaying robot data.

## Verdict summary
- ✅ **Use:** If you are studying how replanning during motion affects robot behavior.
- ❌ **Skip:** If you need a turnkey robot controller or official GEN-0 weights.
