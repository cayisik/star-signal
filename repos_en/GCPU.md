# GCPU — A runtime for models and agent workspaces on one GPU

**Repo:** https://github.com/Generated-Computers/GCPU · **Language:** Python · **License:** Apache-2.0

## What does it do?
The CPU loads the model and launches a CUDA graph. The GPU then schedules agents, generates model output and handles tool calls.

## Use cases
- Measure latency for short tool calls.
- Explore alternative solutions from the same files.
- Study memory use across concurrent agents.

## Pros
- Reduces round trips to the CPU during tool calls.
- Branches can share unchanged data.
- Python and SQLite operations can run in GPU workspaces.

## Cons
- Depends on CUDA-capable NVIDIA hardware.
- The model and working files compete for GPU memory.
- Native git and cc support is experimental.
- The single-stream speedup on A100 did not carry over to H100.

## Repo health
- **Data as of 2026-12-28:** Stars: **371** · Forks: **42** · Open issues/PRs: **2** · Last commit: [2026-12-27](https://github.com/Generated-Computers/GCPU/commit/4009191224f969204b3706d911530e62feb7dd62) · Latest release: [python-3.12-sm80-3](https://github.com/Generated-Computers/GCPU/releases/tag/python-3.12-sm80-3) (2026-12-18) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/Generated-Computers/GCPU)
- Assessment (2026-12-28): Active. The release tag identifies a specific Python build.

## Best practices
- **Scenario:** Capacity → **How to use:** Record free GPU memory as agent count rises.
- **Scenario:** Latency → **How to use:** Compare time to first token with identical models and prompts.
- **Scenario:** Compatibility → **How to use:** Test required compiler and Git operations on a sample project.

## Alternatives
- **vLLM** — for model serving alone.
- **Docker** — for standard Linux toolchains.

## Verdict summary
- ✅ **Use:** If you are benchmarking many short agent operations on CUDA.
- ❌ **Skip:** If you need full Linux compatibility or multiple GPU vendors.
