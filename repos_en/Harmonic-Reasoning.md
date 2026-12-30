# Harmonic Reasoning — openpi research code for updating robot actions as observations arrive

**Repo:** https://github.com/houlong-xiong/Harmonic-Reasoning · **Language:** Python · **License:** Apache-2.0

## What does it do?
Harmonic Reasoning trains a model to turn camera input and language instructions into actions. While the robot moves, the model processes new observations and updates upcoming steps.

The method document and training script cover different layers. The script separates weight loading and validation from logging. Check initial weights before attributing differences to the action-generation method. Relevant files — [docs/harmonic_reasoning.md](https://github.com/houlong-xiong/Harmonic-Reasoning/blob/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/docs/harmonic_reasoning.md) and [scripts/train.py](https://github.com/houlong-xiong/Harmonic-Reasoning/blob/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/scripts/train.py).

**Setup.** See [pyproject.toml](https://github.com/houlong-xiong/Harmonic-Reasoning/blob/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/pyproject.toml) for the declared environment. Version constraint — `Python >=3.11`. The dependency list includes `augmax`, `dm-tree`, `einops`, `equinox` and `flatbuffers`.

**Repository layout.** Of 152 files in the [inspected Git tree](https://github.com/houlong-xiong/Harmonic-Reasoning/tree/e7fad6c82ab7f6182faee17579b5ec255ea7ae16), 11 sit at the root. Leading directories by file count include `src/` (62), `examples/` (45) and `packages/` (14). The most frequent extensions under `src/` account for 61 `.py` and 1 `.typed` files. 14 source files match test naming patterns, including [scripts/train_test.py](https://github.com/houlong-xiong/Harmonic-Reasoning/blob/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/scripts/train_test.py) and [src/openpi/transforms_test.py](https://github.com/houlong-xiong/Harmonic-Reasoning/blob/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/src/openpi/transforms_test.py). This counts files, not test cases or coverage. There are 2 GitHub Actions definitions. See [.github/workflows/test.yml](https://github.com/houlong-xiong/Harmonic-Reasoning/blob/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/.github/workflows/test.yml) and [.github/workflows/pre-commit.yml](https://github.com/houlong-xiong/Harmonic-Reasoning/blob/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/.github/workflows/pre-commit.yml) for triggers and runner environments.

Compare synchronous and asynchronous paths using observation timestamps. Track which samples arriving during a motion can still influence the next plan. Equal throughput does not imply equally fresh inputs.

Match normalization statistics to recorded observations. Rule out input scale changes before attributing movement differences to latency handling.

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

**Development history.** The [3 commits examined on the default branch](https://github.com/houlong-xiong/Harmonic-Reasoning/commits/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/) fall on a single date, 2026-12-23. Of these, 0 have multiple parents. Initial upload fixes are a weak predictor of future response times.

- [2026-12-23 · e7fad6c](https://github.com/houlong-xiong/Harmonic-Reasoning/commit/e7fad6c82ab7f6182faee17579b5ec255ea7ae16) — 2604 additions and 290 deletions across 20 files. The largest line changes were in `src/openpi/harmonic/streaming.py` and `README.md`.

- [2026-12-23 · d3ee2ae](https://github.com/houlong-xiong/Harmonic-Reasoning/commit/d3ee2aef9d7a576c917816eac4a8118e73821a27) — 25537 additions and 3 deletions across 142 files. The largest line changes were in `uv.lock` and `src/openpi/models_pytorch/transformers_replace/models/siglip/modeling_siglip.py`.

## Best practices

**Reading experimental results**

In a Harmonic Reasoning evaluation, record the frame where information was captured and the first frame in which the resulting action changed. Draw the timing boundary before interpreting a speed claim. Preparation, transfer, computation and retrieval have distinct costs. Dividing compute-only time by end-to-end time does not give a meaningful speedup. Record input size and numerical precision with each result.

At ten observations per second, samples arrive about a hundred milliseconds apart. A hypothetical 150-millisecond inference therefore overlaps the next observation. Plot capture time, model input readiness and action execution on one clock to understand which observation guides each motion.

- **Scenario:** Reproducible setup → **How to use:** Clone with submodules and apply the patch in a dedicated virtual environment.
- **Scenario:** ALOHA data → **How to use:** Run a small training trial with `pi05_harmonic_aloha`.
- **Scenario:** Latency test → **How to use:** Vary worker count on the same recording and measure observation-to-command time.

**Worked example.** Mark the frame where an object moves in a recorded robot observation. Separate actions already executed from those still open to revision. Measure the time to the first changed action after the observation. High average sequence throughput can coexist with a long reaction delay. Study this distinction in replay or simulation before considering hardware.

**Scope.** We inspected [README.md](https://github.com/houlong-xiong/Harmonic-Reasoning/blob/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CONTRIBUTING.md](https://github.com/houlong-xiong/Harmonic-Reasoning/blob/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/CONTRIBUTING.md).

## Alternatives
Evaluate the dataset with a base policy first. Preserve observations and initial states for openpi comparisons. Report camera sampling changes separately.

- **openpi** — for baseline π₀ and π₀.₅ experiments.
- **LeRobot** — for collecting and replaying robot data.

## Verdict summary
- ✅ **Use:** If you are studying how replanning during motion affects robot behavior.
- ❌ **Skip:** If you need a turnkey robot controller or official GEN-0 weights.
