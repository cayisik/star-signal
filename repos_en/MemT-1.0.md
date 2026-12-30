# MemT-1.0 — a foundation model family aiming to keep conversation history in fixed-size memory

**Repo:** https://github.com/MemTensor/MemT-1.0 · **Language:** Python · **License:** PolyForm Noncommercial 1.0.0 for software (does not permit commercial use); paper is CC BY-NC-SA 4.0. Model weights and datasets are not automatically covered by these licenses.

## What does it do?
MemT-1.0 is a model architecture and inference implementation aimed at maintaining conversation history in an evolving in-model memory state rather than re-appending it to the context on every query. The repository includes the MemT-1.0-Nano and Flash model families, an SGLang-based server, and a Python client. The project's paper claims strong results among parametric-memory (in-model memory) methods on memory benchmarks and lower memory storage over long histories; the paper also notes that text-based retrieval systems remain stronger, particularly at finding granular evidence.

**Repository layout.** Of 150 files in the [inspected Git tree](https://github.com/MemTensor/MemT-1.0/tree/30b971de00afcd6190bca3ed935117e64e3d6dff), 6 sit at the root. Leading directories by file count include `inference/` (138), `assets/` (5) and `.github/` (1). The most frequent extensions under `inference/` account for 126 `.py`, 3 `.patch` and 3 `.sh` files. 3 source files match test naming patterns, including [inference/tests/test_compat.py](https://github.com/MemTensor/MemT-1.0/blob/30b971de00afcd6190bca3ed935117e64e3d6dff/inference/tests/test_compat.py) and [inference/tests/test_nemotron.py](https://github.com/MemTensor/MemT-1.0/blob/30b971de00afcd6190bca3ed935117e64e3d6dff/inference/tests/test_nemotron.py). This counts files, not test cases or coverage.

## Use cases
- Researching how to carry history in a fixed-size model memory across long interactions
- Experimenting with reusing prior procedural experience in agentic coding workflows
- Serving Nano/Flash model checkpoints with SGLang
- Evaluating results on memory benchmarks without retaining local history context
- Building memory-enabled LLM prototypes for research and experimentation

## Pros
- Offers an approach that converts history into a persistent memory state instead of repeatedly carrying it in full KV context
- The paper reports roughly 66× less persistent state storage and roughly 1.86× end-to-end speedup for Nano at 128K history length compared to a full-context KV cache (under specific benchmark/setup conditions)
- Includes two model sizes and instructions for running with SGLang integration
- Reports general capability and agentic coding evaluations alongside memory benchmarks
- Provides links to the technical report and model family

## Cons
- These results come from the project paper's own experiments; they are constrained by hardware, batch, and measurement conditions and are not independent production guarantees
- Fixed-size memory can lose granular historical details; the paper itself acknowledges memory fidelity/long-history recall as a limitation. Strong text-based memory systems lead on some tasks
- Heavy requirements: the README specifies Linux, NVIDIA CUDA, and a two-GPU example for Nano, with separate serving instructions for Flash
- Setup and inference require alignment across SGLang, checkpoint, and tokenizer versions; it cannot be bolted onto an existing model like a simple plugin
- Software is licensed under PolyForm Noncommercial; commercial use requires separate permission. Terms for weights, data, and third-party components must also be checked separately
- The repo is very new with no GitHub Release; maintenance and field usage history are limited

## Repo health
- **Data as of 2026-12-22:** Stars: **677** · Forks: **53** · Open issues/PRs: **4** · Last commit: **2026-12-21** · Latest release: **none** · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and last push 2026-12-21 keep it live, but there are no GitHub releases at all.

**Development history.** The [9 commits examined on the default branch](https://github.com/MemTensor/MemT-1.0/commits/30b971de00afcd6190bca3ed935117e64e3d6dff/) span 7 distinct dates from 2026-10-20 through 2026-12-30. Of these, 0 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-12-30 · 30b971d](https://github.com/MemTensor/MemT-1.0/commit/30b971de00afcd6190bca3ed935117e64e3d6dff) — 417 additions and 275 deletions across 9 files. The largest line changes were in `LICENSE` and `inference/LICENSE`.

- [2026-12-21 · 8581cb1](https://github.com/MemTensor/MemT-1.0/commit/8581cb1a43a06122f8ef188070bba1487a299c4c) — 242 additions and 13 deletions across 14 files. The largest line changes were in `inference/tests/test_compat.py` and `inference/tests/test_rocm_guard.py`.

## Best practices
- **Scenario:** Long-conversation agent prototype → **How to use:** Write recall and misremembering tests for your own tasks first; measure loss of critical details alongside speed and storage.
- **Scenario:** Benchmark comparison → **How to use:** Reproduce the paper's benchmark conditions and full-context/retrieval baselines; don't generalize the project-reported speedup directly to your own hardware.
- **Scenario:** Application requiring sensitive or auditable records → **How to use:** Store critical source text in an external, queryable store; never treat model memory as the sole source of truth.
- **Scenario:** Productization → **How to use:** Put licenses and model weight terms through legal/compliance review; plan GPU capacity, checkpoint distribution, and model version pinning up front.

**Worked example.** Set a deadline, revise it halfway through and ask for the current date at the end. Track updated decisions separately from long-term recall and memory usage.

Related source — [inference/pyproject.toml](https://github.com/MemTensor/MemT-1.0/blob/30b971de00afcd6190bca3ed935117e64e3d6dff/inference/pyproject.toml).

## Alternatives
- RAG / text-based memory systems — when showing which past passage supports an answer and preserving granular fidelity matter more.
- Mem0 or Graphiti — when you want to add a separate memory infrastructure alongside an existing foundation model.
- Long-context general-purpose models — when you want to prototype without setting up a custom model server and GPU infrastructure.

## Verdict summary
- ✅ **Use:** To research evolving in-model memory, run controlled benchmarks, or build prototypes in a GPU experiment environment; measure the paper's claims independently.
- ❌ **Skip:** If you need a commercially permissive license, low hardware cost, verifiable/cited history access, or mature production guarantees.
