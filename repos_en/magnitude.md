# Magnitude — open-source inference engine that tiers models across GPU, RAM, and SSD to run on everyday Macs and PCs

**Repo:** https://github.com/magnitudedev/magnitude · **Language:** Rust (engine; desktop app and CLI in TypeScript) · **License:** Apache-2.0

## What does it do?
Magnitude is a local inference engine that runs open-weight LLMs (especially ultra-sparse MoEs) by tiering them across GPU VRAM, system RAM, and NVMe SSD. Shared layers and the most-used experts sit in VRAM, the next tier in RAM, and the rest on SSD; on every token the engine reads upcoming experts ahead of time and feeds them to the GPU. A kernel compiler called Seismic tunes each model automatically on the exact chip you download it for; it opens an OpenAI- and Anthropic-compatible API on `:10100` and connects to agents like Pi, OpenCode, Hermes, Codex, Claude Code, and Cline in one click.

## Use cases
- Running coding agents (Pi, OpenCode, Hermes, OpenClaw, Codex, Claude Code, Oh My Pi, Cline) on local open models, without token costs or cloud dependency.
- Trying large MoE models (DeepSeek V4.1 Flash, Qwen, etc.) on a single machine when VRAM is not enough, using RAM/SSD streaming.
- Running agents over confidential code and documents: per the README, prompts, files, and models never leave the machine.
- Installing as a desktop app, headless CLI (`magnitude serve`), Docker image (`magnitudedev/magnitude`), or network-accessible server.
- Running GGUF models already present in LM Studio, Ollama, llama.cpp, or the Hugging Face cache without copying them.
- Reading or contributing to inference engineering on kernel tuning, speculative decoding, and MoE streaming (Rust + TypeScript monorepo).

## Pros
- **Uses the whole machine:** Predicts and prefetches experts from SSD and combines them with VRAM/RAM tiers, so models that do not fit in VRAM still run.
- **Chip-specific tuning:** The Seismic kernel autotuner compiles and measures variants on your exact hardware while downloading a model; each model gets a speculative drafter and a low-bit KV cache (8-bit keys / 4-bit values).
- **Agent-ready:** One click points eight agent clients at `http://127.0.0.1:10100`; an OpenAI-compatible API connects everything else.
- **Wide platform matrix:** Apple Silicon (Metal), Ampere+ NVIDIA (CUDA), AMD/Intel (Vulkan 1.3), and CPU; macOS, Windows, Linux; desktop, CLI, and Docker.
- **Open license, offline privacy:** Apache-2.0; once a model is downloaded no internet is needed and there are no token fees.
- **User-focused design:** Hardware profiling, up to three model recommendations, in-place discovery of existing GGUF files, structured diagnostics via `magnitude status`, and detailed troubleshooting docs.

## Cons
- **Speed claims are contested:** The launch claimed "up to 2x faster than llama.cpp"; independent users and reviews reported llama.cpp/MLX faster on an M5 Max and llama.cpp faster on an RTX 5070 Ti. In the launch table reviews cited, the gain was +92% on Metal decode and +19% on CUDA decode, single-digit on prefill.
- **Young, fast-moving product:** 0.3.x series; releases 0.3.46–0.3.50 shipped in two days. Among 128 open issues are concrete complaints about hardware detection, model fit (e.g. #828: refused on a 12 GB card by 232 MiB), AMD Vulkan stalls (#832), and Metal load failures (#811).
- **Multi-GPU is partial:** The docs describe splitting across multiple GPUs, but in #822 a streamed MoE model on a 2x RTX 3090 machine falls back to a single GPU without using the second card.
- **Limited model coverage:** Not any GGUF—only GGUF files (including quants and fine-tunes) of supported families run. The catalog is kept narrow; model licenses are separate from Magnitude's and some are gated.
- **Telemetry ambiguity:** The README says nothing leaves the machine, yet issue #812 asking for a launch flag to disable telemetry is open. Verify telemetry behavior before installing on corporate devices.
- **Heavy monorepo, pivoted history:** The repo was created in 2026-06 and gained visibility with the late-September 2026 inference-engine launch; `packages/agent`, `web`, and `packages/sdk` remain from the earlier agent platform. ~225 MB / 6,500+ files; building needs Rust, Bun, and the CUDA/Metal toolchain; do not install the old npm package.

## Repo health
- **Data as of 2026-12-23:** Stars: **24,473** · Forks: **2,064** · Open issues/PRs: **164** (128 issues + 36 PRs) · Last commit: **2026-12-23** · Latest release: **@magnitudedev/cli@0.3.50** (2026-12-22) · Last push: 2026-12-23 · Archived: no
- Assessment (2026-12-23): **active** — last commit 2026-12-23, last release 2026-12-22, five patches in two days; 24.4k stars and 109 watchers. But the agenda is mostly bug fixes and platform compatibility; 128 open issues and frequent releases signal the risk of a fast-moving early-stage product.

## Best practices
- **Scenario:** Desktop + coding agent → **How to use:** Install from the app, wait for hardware measurement to finish on first launch, download one of the three recommended models; copy the agent command from **Connections → Connect**, run it in your project folder, and pick the Magnitude model in the agent's model selector.
- **Scenario:** Headless server / remote machine → **How to use:** `curl -fsSL https://magnitude.dev/install.sh | sh` → `magnitude serve` → `magnitude status`; open the app with `magnitude app open` or `http://127.0.0.1:10100`; for access from another computer enable Network access with an API key and use `http://SERVER:10100/inference/v1` as the base URL.
- **Scenario:** Container → **How to use:** Run the `magnitudedev/magnitude` image with `--gpus all` (CUDA) or `--device /dev/dri` (Vulkan) plus `-v magnitude:/data -p 10100:10100`; on macOS containers cannot see the GPU, so use the desktop app for speed.
- **Scenario:** Model selection and verification → **How to use:** Confirm the GPU shows "in use" with `magnitude hardware`, use `magnitude devices set` on hybrid laptops; use `magnitude models recommend`, `magnitude models pull "MODEL_ID"`, and `magnitude models families`; compare speed with llama.cpp at your own context length and model.
- **Scenario:** Agent connection broken / first response slow → **How to use:** Run `magnitude connections sync` then restart the agent; for first-request latency **Load** the model ahead of time or set `modelIdleTimeoutMinutes`; if it persists, check `magnitude status` and the Settings → General → Status message.
- **Scenario:** Update discipline → **How to use:** Pin the version (0.3.x patches ship fast), scan open issues against your hardware before updating, and keep llama.cpp/Ollama installed as a fallback.

## Alternatives
- **llama.cpp** — Widest GGUF/model/hardware coverage and flag-level control; mature, strong community evidence, and often faster on new hardware. Choose it over Magnitude when you want to tune every model by hand.
- **Ollama** — The simplest "give a model name, it runs" experience and a broad model library; no kernel tuning, MoE SSD streaming, or automatic agent configuration. Choose it when ease of setup and stability come first.
- **LM Studio** — GUI-focused local runner for human chat; broad model browsing and a graphical interface. Choose it when you experiment on the desktop instead of serving agent traffic.
- **MLX / mlx-lm** — Raw speed and mature Apple kernels on newer M-series chips; no agent integration or cross-platform support. Choose it when you want the Mac's full performance.
- **vLLM / SGLang** — Multi-user, high-concurrency production server; Magnitude is for single-user, single-machine use. Choose it when you need server-scale serving.

## Verdict summary
- ✅ **Use:** On a single-user workstation with Apple Silicon (ideally 16 GB+) or an Ampere+ NVIDIA / Vulkan 1.3 GPU when you want coding agents (OpenCode, Pi, Claude Code, Codex, Cline) on local models; when you want to try MoEs that do not fit in VRAM via RAM/SSD streaming, one-click agent connection, and data staying on the machine under Apache-2.0. Provided you accept pinning versions and falling back to llama.cpp when needed.
- ❌ **Skip:** If you need a multi-user production service, reliable multi-GPU, or any GGUF outside the supported families; or if you expect zero-surprise stability, speed on an Intel Mac/CPU, or an independently verified 2x speed guarantee.
