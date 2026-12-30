# Ollaya — model server that exposes open decision models over a local API

**Repo:** https://github.com/ollaya-dev/ollaya · **Language:** Rust · **License:** Apache-2.0 (server; licenses of downloaded models may vary separately)

## What does it do?
Ollaya runs non-text-generating decision models (models that perform classification, scoring, and option selection) on your computer or your own server. It provides an Ollama-like CLI/daemon and also aims to connect open models to applications via a `/v1/systemone` endpoint compatible with TypeSafe's Jev API format. The goal is not to write long responses in place of an LLM, but to make fast, structured decisions such as agent routing, triage, guardrails, and tool approval.

**Setup.** See [Cargo.toml](https://github.com/ollaya-dev/ollaya/blob/1fe5027dd5e01855527b75f73b44c499f6e998dc/Cargo.toml) for the declared environment. Version constraint — `Rust 1.90`. The dependency list includes `ollaya-api`, `ollaya-decision`, `ollaya-lang`, `ollaya-mlx` and `ollaya-mlx-sys`.

**Repository layout.** Of 1264 files in the [inspected Git tree](https://github.com/ollaya-dev/ollaya/tree/1fe5027dd5e01855527b75f73b44c499f6e998dc), 11 sit at the root. Leading directories by file count include `registry/` (261), `convert/` (204) and `crates/` (196). The most frequent extensions under `registry/` account for 3 `.8b`, 1 `.6b` and 1 `.1` files. 20 source files match test naming patterns, including [convert/tests/test_fork.py](https://github.com/ollaya-dev/ollaya/blob/1fe5027dd5e01855527b75f73b44c499f6e998dc/convert/tests/test_fork.py) and [convert/tests/test_fp16.py](https://github.com/ollaya-dev/ollaya/blob/1fe5027dd5e01855527b75f73b44c499f6e998dc/convert/tests/test_fp16.py). This counts files, not test cases or coverage. There are 3 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/ollaya-dev/ollaya/blob/1fe5027dd5e01855527b75f73b44c499f6e998dc/.github/workflows/ci.yml) and [.github/workflows/desktop.yml](https://github.com/ollaya-dev/ollaya/blob/1fe5027dd5e01855527b75f73b44c499f6e998dc/.github/workflows/desktop.yml) for triggers and runner environments.

## Use cases
- Sorting incoming emails/tickets by category and priority
- Routing an agent request to the appropriate model or tool
- Generating labels and scores such as risk, sentiment, or intent
- Checking a tool call with a local decision model before executing it
- Testing a client that uses TypeSafe/Jev with a self-hosted open model

## Pros
- Local or self-hosted execution can ensure data never leaves the machine
- Provides an Ollama-like `pull`, `run`, `list` CLI and HTTP API
- CPU and various acceleration options are supported depending on the model and operating system
- Includes numerous model families along with CLI, desktop app, and MCP server integrations
- The project states that it publishes model evaluations with benchmarks and raw data; accuracy, calibration, speed, and memory can be compared per model

## Cons
- API format compatibility does not mean model quality or behavior is identical to Jev; some models may be much weaker on specific tasks
- There are constraints on long inputs, multi-choice questions, and per-model context limits; for example, the docs warn of short context limits on Laya models and degradation on questions with more than 20 choices
- Large models may require a GPU/RAM/VRAM; model files must be downloaded and there may be initial loading/warm-up latency
- Benchmarks were run by the project itself; do not assume production performance without testing on your own data and hardware
- The Apache-2.0 repo license does not apply to all downloaded models; some weights may have commercial use restrictions
- Very young project with a rapidly changing model catalog; pinning versions and model tags may be necessary

## Repo health
- **Data as of 2026-12-22:** Stars: **1,532** · Forks: **98** · Open issues/PRs: **9** · Last commit: **2026-12-18** · Latest release: **v0.18.0** (2026-10-25) · Last push: 2026-12-18 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and last push 2026-12-18; although latest release v0.18.0 dates from 2026-10-25, weekly development flow continues, growing fast early on with 1,532 stars and 98 forks.

**Development history.** The [30 commits examined on the default branch](https://github.com/ollaya-dev/ollaya/commits/1fe5027dd5e01855527b75f73b44c499f6e998dc/) span 11 distinct dates from 2026-10-25 through 2026-12-18. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-18 · 1fe5027](https://github.com/ollaya-dev/ollaya/commit/1fe5027dd5e01855527b75f73b44c499f6e998dc) — 5114 additions and 137 deletions across 30 files. The largest line changes were in `crates/ollaya-server/src/scheduler.rs` and `crates/ollaya-server/tests/http.rs`.

- [2026-12-05 · cd1022e](https://github.com/ollaya-dev/ollaya/commit/cd1022e9580770cfd18f34ab4703510130d08250) — 97 additions and 23 deletions across 3 files. The largest line changes were in `convert/tests/test_fork.py` and `convert/ollaya_convert/families/kev/export.py`.

## Best practices
- **Ticket routing:** Set aside a test set from real labeled examples; measure the model's probability calibration and the cost of misrouting.
- **Agent guardrails:** Do not treat a model decision as a standalone security boundary; protect high-risk operations with allowlists and human approval.
- **Migrating a Jev client:** Swap the URL and model name; alongside API compatibility, compare accuracy and latency on your own queries.
- **Local deployment:** Start with a small CPU model; measure RAM/VRAM, cold load, and concurrent requests before scaling up model size.
- **License compliance:** Read the license of the chosen model weights separately; pin the model tag and version.

**Worked example.** Prepare three labelled decision categories. Measure accuracy, response parsing and latency independently. Valid JSON can contain the wrong class. Revisit prior mistakes when switching models.

Related source — [Dockerfile](https://github.com/ollaya-dev/ollaya/blob/1fe5027dd5e01855527b75f73b44c499f6e998dc/Dockerfile).

## Alternatives
- **Ollama** — for serving general-purpose text-generating LLMs locally when you do not need dedicated decision-model benchmarks/labels.
- **TypeSafe Jev** — if you want a managed Jev service instead of open models and self-hosting.
- **ONNX Runtime / llama.cpp** — if you want to build your own model loading and API layer for lower-level control.
- **Rule-based classifiers** — if you do not want model download/runtime infrastructure for a small number of deterministic rules.

## Verdict summary
- ✅ **Use:** If you want to make fast, structured decisions for agents or applications using local/self-hosted open models, or try out a Jev-compatible endpoint.
- ❌ **Skip:** If you are looking for a chat model that generates long free-form text responses, or if you plan to automate critical decisions without measuring accuracy on your own data.
