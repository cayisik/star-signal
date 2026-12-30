# NemoSand — an experimental toolkit for connecting DeepSeek conditional memory to NemoChonk

**Repo:** https://github.com/RNA4219/NemoSand · **Language:** Python · **License:** MITNC-1.0

## What does it do?
NemoSand connects DeepSeek’s Engram lookup table for token sequences to a frozen NemoChonk model. The models split text differently, so the toolkit maps between them using shared byte sequences.

Compare summary metrics with gating code. Thresholding and phase scheduling are separate functions. Report actual memory accesses when active row counts vary across timing runs. Relevant files — [results/summary_metrics.json](https://github.com/RNA4219/NemoSand/blob/7a3903452055d2e687830d4bf6d5c79ad57c23a6/results/summary_metrics.json) and [src/engram_graft/gating.py](https://github.com/RNA4219/NemoSand/blob/7a3903452055d2e687830d4bf6d5c79ad57c23a6/src/engram_graft/gating.py).

**Setup.** See [pyproject.toml](https://github.com/RNA4219/NemoSand/blob/7a3903452055d2e687830d4bf6d5c79ad57c23a6/pyproject.toml) for the declared environment. Version constraint — `Python >=3.10`.

**Repository layout.** Of 107 files in the [inspected Git tree](https://github.com/RNA4219/NemoSand/tree/7a3903452055d2e687830d4bf6d5c79ad57c23a6), 6 sit at the root. Leading directories by file count include `results/` (82), `src/` (7) and `patches/` (3). The most frequent extensions under `results/` account for 52 `.json`, 26 `.tsv` and 4 `.csv` files. 2 source files match test naming patterns, including [tests/test_training.py](https://github.com/RNA4219/NemoSand/blob/7a3903452055d2e687830d4bf6d5c79ad57c23a6/tests/test_training.py) and [tests/test_engram_graft.py](https://github.com/RNA4219/NemoSand/blob/7a3903452055d2e687830d4bf6d5c79ad57c23a6/tests/test_engram_graft.py). This counts files, not test cases or coverage. There is one GitHub Actions definition. See [.github/workflows/ci.yml](https://github.com/RNA4219/NemoSand/blob/7a3903452055d2e687830d4bf6d5c79ad57c23a6/.github/workflows/ci.yml) for triggers and runner environments.

Repeat warm-cache timings with a new question set to reveal the impact of disk access.

Compare familiar and novel queries and record matching row counts alongside total latency.

## Use cases
- Study memory transfer across model architectures.
- Measure alignment of shared tokens.
- Measure disk lookup latency.
- Compare answers with memory enabled and disabled.

## Pros
- Both GGUF files remain unchanged.
- Lookups wait until an incomplete UTF-8 character is complete.
- The repository includes a training script and verification results.
- It provides a control experiment with shuffled rows.

## Cons
- The donor table alone takes 208.9 GB. Model files require separate downloads.
- The experiment uses a patched llama.cpp build.
- Shuffling changes both gate and value. The result alone cannot establish factual transfer.
- Section 2 of the custom MITNC-1.0 license includes Claude-related restrictions.

## Repo health
- **Data as of 2026-12-28:** Stars: **322** · Forks: **14** · Open issues/PRs: **1** · Last commit: [2026-12-24](https://github.com/RNA4219/NemoSand/commit/7a3903452055d2e687830d4bf6d5c79ad57c23a6) · Latest release: [v0.2.1](https://github.com/RNA4219/NemoSand/releases/tag/v0.2.1) (2026-12-24) · Last push: 2026-12-24 · Archived: no · [GitHub](https://github.com/RNA4219/NemoSand)
- Assessment (2026-12-27): active and experimental. Reported measurements cover one model pair.

**Development history.** The [10 commits examined on the default branch](https://github.com/RNA4219/NemoSand/commits/7a3903452055d2e687830d4bf6d5c79ad57c23a6/) span 3 distinct dates from 2026-12-20 through 2026-12-24. Of these, 0 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-12-24 · 7a39034](https://github.com/RNA4219/NemoSand/commit/7a3903452055d2e687830d4bf6d5c79ad57c23a6) — 841 additions and 313 deletions across 18 files. The largest line changes were in `scripts/activation_data.py` and `tests/test_engram_graft.py`.

- [2026-12-21 · 8daeed4](https://github.com/RNA4219/NemoSand/commit/8daeed473b134b5d449faa974084494052331878) — 1779 additions and 296 deletions across 16 files. The largest line changes were in `patches/llama_cpp_b13522/nemochonk.cpp.diff` and `scripts/train_m5_kl_adapter.py`.

- [2026-12-21 · 4f15318](https://github.com/RNA4219/NemoSand/commit/4f1531862a05c472d24be6c67536155f7460ff23) — 17 additions and 3 deletions across 1 file. Files touched — `README.md`.

## Best practices

**Reading experimental results**

For NemoSand, separate row lookup time from the cost of incorporating the result into inference. Draw the timing boundary before interpreting a speed claim. Preparation, transfer, computation and retrieval have distinct costs. Dividing compute-only time by end-to-end time does not give a meaningful speedup. Record input size and numerical precision with each result.

For illustration, eight milliseconds of setup plus two of computation become nine milliseconds total if computation doubles in speed. Verify equivalent output and a tolerable error bound. Isolate the cold run and report median and worst subsequent times. In deadline-driven systems, rare stalls hidden by averages can determine suitability.

- **Scenario:** Baseline → **How to use:** Compare output logits at `alpha = 0` against the unpatched model.
- **Scenario:** Latency → **How to use:** Run the same input with cold and warm caches and report timings separately.
- **Scenario:** Accuracy → **How to use:** Score the same questions with memory disabled, enabled and shuffled.

**Worked example.** Align both models' token boundaries for a short Turkish word. Mark when memory is queried if a character straddles two pieces. Compare memory off, correct rows and shuffled rows. Similar results in the last two conditions weaken attribution to retrieval of the right knowledge. Track cache warmup separately.

**Scope.** We inspected [README.md](https://github.com/RNA4219/NemoSand/blob/7a3903452055d2e687830d4bf6d5c79ad57c23a6/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CHANGELOG.md](https://github.com/RNA4219/NemoSand/blob/7a3903452055d2e687830d4bf6d5c79ad57c23a6/CHANGELOG.md).

## Alternatives
Haystack supports updating documents and llama.cpp a single-model baseline. NemoSand investigates transferred conditional memory. Keep the objectives distinct.

- **llama.cpp** — for standard inference with a single GGUF model.
- **Haystack** — for retrieving information from searchable documents.

## Verdict summary
- ✅ **Use:** If you have the hardware to run controlled experiments on model memory transfer.
- ❌ **Skip:** If you need a ready-made chat app or a proven accuracy gain.
