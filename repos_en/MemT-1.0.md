# MemT-1.0 — a foundation model family aiming to keep conversation history in fixed-size memory

**Repo:** https://github.com/MemTensor/MemT-1.0 · **Language:** Python · **License:** PolyForm Noncommercial 1.0.0 for software (does not permit commercial use); paper is CC BY-NC-SA 4.0. Model weights and datasets are not automatically covered by these licenses.

## What does it do?
MemT-1.0 is a model architecture and inference implementation aimed at maintaining conversation history in an evolving in-model memory state rather than re-appending it to the context on every query. The repository includes the MemT-1.0-Nano and Flash model families, an SGLang-based server, and a Python client. The project's paper claims strong results among parametric-memory (in-model memory) methods on memory benchmarks and lower memory storage over long histories; the paper also notes that text-based retrieval systems remain stronger, particularly at finding granular evidence.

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
- **Live (2026-12-03):** Stars: **653** · Forks: **51** · Open issues/PRs: **9** · Last push: 2026-11-20 · Latest release: none
- Last commit: Oct 20, 2026 · Stars: 366 · Open issues: 4 · Latest release: None
- Assessment: **Active, early stage** — the repo was created on Oct 19, 2026, with the last commit made one day later; no GitHub Release is visible yet. Data retrieved from the GitHub API on Oct 23, 2026.

## Best practices
- **Scenario:** Long-conversation agent prototype → **How to use:** Write recall and misremembering tests for your own tasks first; measure loss of critical details alongside speed and storage.
- **Scenario:** Benchmark comparison → **How to use:** Reproduce the paper's benchmark conditions and full-context/retrieval baselines; don't generalize the project-reported speedup directly to your own hardware.
- **Scenario:** Application requiring sensitive or auditable records → **How to use:** Store critical source text in an external, queryable store; never treat model memory as the sole source of truth.
- **Scenario:** Productization → **How to use:** Put licenses and model weight terms through legal/compliance review; plan GPU capacity, checkpoint distribution, and model version pinning up front.

## Alternatives
- RAG / text-based memory systems — when showing which past passage supports an answer and preserving granular fidelity matter more.
- Mem0 or Graphiti — when you want to add a separate memory infrastructure alongside an existing foundation model.
- Long-context general-purpose models — when you want to prototype without setting up a custom model server and GPU infrastructure.

## Verdict summary
- ✅ **Use:** To research evolving in-model memory, run controlled benchmarks, or build prototypes in a GPU experiment environment; measure the paper's claims independently.
- ❌ **Skip:** If you need a commercially permissive license, low hardware cost, verifiable/cited history access, or mature production guarantees.
