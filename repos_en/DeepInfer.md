# DeepInfer — Open-source core of DeepSeek's production high-performance inference framework built specifically for V4.1-Flash

**Repo:** https://github.com/deepseek-ai/DeepInfer · **Language:** Python (+ C++/CUDA) · **License:** Apache-2.0

## What does it do?
The open-source release of the inference engine powering DeepSeek's own large-scale service. It exclusively supports DeepSeek-V4.1-Flash and runs on NVIDIA SM100 (Blackwell) or Huawei Ascend 950, carrying production optimizations such as Wide-EP MoE, EPLB, DSpark speculative decoding, SWA bounded replay, and deterministic sampling. However, this is not an "out-of-the-box OpenAI-compatible server": it is a core for offline inference; KV cache, EPD disaggregation routing, and DP load balancing are out of scope.

## Use cases
- Serving DeepSeek V4.1-Flash at high throughput on your own cluster.
- Reference for contributing to vLLM/SGLang: studying wide-EP, scheduler, and kernel design.
- Inference on Huawei Ascend 950 (China market / import-substitution scenarios).
- Production workloads requiring 1M context, agent/tool calling, and visual inputs.
- Offline evaluation and Pareto benchmarking (`eval/`, `examples/sweep`).
- Testing and compliance pipelines requiring deterministic / batch-invariant inference.

## Pros
- **Production-proven:** A single cluster serves 155 trillion tokens/day, generating $38 revenue per GPU-hour (off-peak); running in DeepSeek's own service.
- **Modern optimization suite:** Wide-EP decode (EP64–128) + EPLB, DSpark, SWA bounded replay, async scheduler, batch-invariant and deterministic sampling, structured outputs (regex/JSON schema/EBNF).
- **Dual hardware support:** SM100 and Ascend 950; an open-source inference stack running on Ascend is rare in the industry.
- **Kernel stack:** FlashMLA, DeepGEMM, DeepEP, DeepSelect, and TileLang; pinned as submodules.
- **Transparent engineering:** 372-line deployment Q&A explaining with rationale why they don't use TP/CP, why they retain KV cache for 72+ hours, and why they chose Wide-EP for decode.
- **Permissive license and traction:** Apache-2.0; 2,355 points / 892 comments on HN, 25K stars, 215 open PRs.

## Cons
- **Very high hardware gate:** SM100 and Ascend 950 only (no `sm90` references in the codebase, no H100/H200). ~510 GB weights; benchmarked with 4-GPU prefill + 64-GPU decode.
- **Missing components:** No KV cache, no VE/Prefill/Decode disaggregation routing, and no DP load balancer; also no HTTP/OpenAI server (entrypoint is only `llm.py`, examples are offline).
- **Single model:** V4.1-Flash only; adapting it to V3.x/R1 or another architecture requires heavy engineering.
- **Build overhead:** Python 3.12, GCC ≥13, CUDA 13.2 (`torch==2.13.0+cu132`, `flash-attn-4` beta), CANN 9.2, 6 submodules, and `./build.sh`.
- **Low maturity:** v0.1.0, 6 commits total, no tags/releases, issue tracker closed; against 215 open PRs, only 2 of 25 closed PRs have been merged—indicating a review bottleneck.
- **Regulatory risk:** In the US, the October 20, 2026 DHS determination removes DeepSeek products from federal civilian systems; legal review is mandatory for enterprise use.
- **Expensive to verify:** Claimed throughput is on a 64-GPU cluster; a small team cannot reproduce the same benchmark.

## Repo health
- **Live (2026-12-03):** Stars: **27,598** · Forks: **3,396** · Open issues/PRs: **315** · Last push: 2026-12-02 · Latest release: none
- Last commit: **November 3, 2026** · Stars: **25,412** · Open PRs: **215** (issue tracker closed) · Latest release: **none (v0.1.0)**
- Created October 16, 2026 · first commit October 20 · 6 commits · 4 contributors · 3,104 forks · 342 files · ~3.2 MB · Apache-2.0
- Assessment: **early stage / code drop** — strong community interest and PR traffic, but no releases and slow merge velocity.

## Best practices
- **Scenario:** Building and trying it out → **How to use:** Ubuntu 24.04 + CUDA 13.2 + GCC 13 + Python 3.12; `git submodule update --init --recursive`, `export DEEPINFER_ACCELERATOR=nvidia`, `./build.sh`; if the build breaks, fall back to the torch/flash-attn pins in `requirements-nvidia.txt`.
- **Scenario:** First run → **How to use:** Place the 510 GB weights on local disk via `DEEPINFER_HF_MODEL_DIR` and run `examples/offline_inference.py`; do not try on a single GPU, as OOM is expected below an 8×B200-class node.
- **Scenario:** Performance benchmarking → **How to use:** Reproduce the Pareto curve on your own hardware with `examples/sweep/run_sweep.sh`; do not read the README's 4/64 GPU numbers as single-GPU results.
- **Scenario:** Production serving → **How to use:** Build your own KV cache (3FS or your own store), EPD router, and DP load balancer; map the API protocol using `deepseek-recipe`; add autoscaling and health checks.
- **Scenario:** Cluster sizing → **How to use:** Use the smallest possible EP2–8/DP2–8 for prefill and EP64–128 Wide-EP for decode; do not use TP/CP (rationale in Q&A).
- **Scenario:** Cost planning → **How to use:** $38/GPU-hour reflects DeepSeek's utilization and off-peak pricing; recalculate with your own utilization rate instead of using it as a direct multiplier.
- **Scenario:** Compliance → **How to use:** Check with your legal team if subject to US federal/NDAA rules; verify non-EU hosting and local regulations.

## Alternatives
- **vLLM** — general-purpose, broad hardware support including H100/A100, OpenAI-compatible server; the right starting point for most teams.
- **SGLang** — high-performance serving, RadixAttention, broad model support.
- **TensorRT-LLM** — maximum performance on NVIDIA; includes Blackwell support.
- **LMDeploy** — efficient serving, widely used in the Chinese ecosystem.
- **HF TGI** — enterprise-oriented, broad model support.
- **llama.cpp** — CPU/consumer GPU, quantized, small scale.
- **MindIE (Huawei)** — official serving stack for Ascend; alternative/complement to DeepInfer.
- **DeepGEMM / FlashMLA / DeepEP** — if you only want kernel-level optimizations.

## Verdict summary
- ✅ **Use:** You have an SM100/GB200 or Ascend 950 cluster, plan to serve V4.1-Flash, and have a team to write the KV cache/router/LB, or you are looking for a reference for performance research.
- ❌ **Skip:** You have H100/A100/RTX GPUs (use vLLM/SGLang); want to try it on a single GPU; expect an out-of-the-box OpenAI API; fall under US federal scope; need release and maintenance guarantees; or want to run V3.x/R1.
