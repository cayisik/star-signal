# GCPU — A runtime for models and agent workspaces on one GPU

**Repo:** https://github.com/Generated-Computers/GCPU · **Language:** Python · **License:** Apache-2.0

## What does it do?
GCPU is an experimental system that keeps a language model and agents' workspaces on the same NVIDIA graphics card. It aims to reduce trips between processor and card when an agent runs tests or changes files. Tools similar to `bash`, Git, Python and SQLite run on the card. Work needing a network or real process can go to a restricted host worker.

## Use cases
- Measure latency for many short agent tasks.
- Open quick working branches of one project.
- Research processor use in a model server.
- Study operating environments on a GPU.

## Pros
- **A different architecture:** model, files and tools stay in one place.
- **Forking is cheap:** unchanged files and context are shared.
- **An independent H100 result is published,** not only good A100 figures.
- **A GPU-only mode:** commands needing the host can be refused; the license is Apache 2.0.

## Cons
- **Headline speeds are not general:** results such as 2.4x and 130x come from specific A100 tests. The A100 single-stream gain was not repeated on H100.
- **Freezes are reported with Windows drivers:** an open test item shows graphs stalling on some cards ([#5](https://github.com/Generated-Computers/GCPU/issues/5)).
- **Not full Linux:** native Git and C compilation are experimental, and large `cargo` or `npm` jobs do not suit it.
- **One brand:** it needs NVIDIA CUDA and enough graphics memory.
- **Delay may vary under load:** later output is less even than vLLM at 16 users.

## Repo health
- **Data as of 2026-12-30:** Stars: **376** · Forks: **44** · Open issues/PRs: **3** · Last commit: [2026-12-29](https://github.com/Generated-Computers/GCPU/commit/2587f8f8bdcc8f9240a2d1fc78649dea21313e57) · Latest release: [python-3.12-sm80-3](https://github.com/Generated-Computers/GCPU/releases/tag/python-3.12-sm80-3) (2026-12-18) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/Generated-Computers/GCPU)
- Assessment (2026-12-30): **experimental and active** — opened on December 9, 2026, last changed December 29. The documentation and limits were reviewed; it was not tried on hardware.

## Best practices
- **Scenario:** Pilot → **How to use:** First check compatibility results in #5 for your card and driver.
- **Scenario:** Measurement → **How to use:** Compare first response, later variation and memory with the same model, prompts and agents.
- **Scenario:** Security → **How to use:** Use GPU-only mode when no network is needed, and do not quietly widen access when work is refused.

## Alternatives
- **vLLM** — If you only need a language model server.
- **Docker** — If you want all Linux tools and common isolation.
- **A temporary remote virtual machine** — If separating agent work from the card matters more.

## Verdict summary
- ✅ **Use:** If you have a suitable NVIDIA server and are researching the cost of short agent tasks.
- ❌ **Skip:** If you need stable production service, a full Linux development environment or other graphics cards.
