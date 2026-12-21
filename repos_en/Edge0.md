# Edge0 — Inference engine that runs 145B/120B sparse MoE models on a single consumer GPU or 64 GB Mac by streaming weights from SSD

**Repo:** https://github.com/Edge0-AI/Edge0 · **Language:** C++ · **License:** Apache-2.0 (code; models are licensed separately)

## What does it do?
Edge0 is an inference framework for sparse (MoE) large language models that keeps expert layers on SSD and streams only the needed ones instead of fitting all weights into memory. A "prerouter" predicts which experts will be needed one step ahead to overlap disk reads with compute. The `edge0-infer` engine bundles a CLI, an OpenAI/Anthropic-compatible local server, and the Edge0 Chat desktop app for Windows/macOS into a single binary. The repo also links to weight bundles for Edge0-145B/120B (based on Qwen3.8-Flash-Next, 4-bit "latent MoE") and earlier 35B/8B models, along with the technical report (arXiv:2609.18063).

## Use cases
- Running a 120B–145B-class model on a single NVIDIA GPU (CUDA 13; 24 GB VRAM + ~20 GiB RAM budget) to test local agents and coding
- Serving the same models on a 64 GB Apple Silicon Mac via Metal (`serve` or `chat`, adding a second GPU as an expert tier for dual-card setups)
- Connecting a local OpenAI/Anthropic-compatible endpoint to Open WebUI, an IDE, or your own agent client
- Running 35B/8B models on iOS, Android, macOS, and Windows (CPU/Vulkan/Metal)
- Multimodal usage: sending `/image` or `image_url` to chat using the `mmproj-BF16.gguf` vision encoder
- Researching and experimenting with SSD expert streaming and routing prediction (Apache-2.0 code, technical report)

## Pros
- Rare target in its category: runs 120B–145B sparse models on a single 24 GB card or 64 GB Mac; community measurements report concrete numbers like ~52.8 tok/s on an RTX 3090 and ~57 tok/s on an M2 Ultra
- Concrete technical controls: memory/VRAM flags such as `--mmap-experts`, `--resident-budget-gib`, `--vram-reserve-mib`, and `--spec` are documented; dual-GPU support (without NVLink) is included
- Single inference binary (`edge0-infer`) + desktop app + OpenAI/Anthropic-compatible API; standardized tool-call error responses since the week of November 16
- Rapid release pace: from v0.1.1 to v0.3.2 in 8 weeks since its early September debut; 1,500+ forks and 10+ regular contributors
- Source code is Apache-2.0 and the engine fork Strata is MIT; runs locally on your own hardware without secrets or telemetry concerns
- Six-language README, detailed setup/troubleshooting docs, and test presets (`ctest --preset cpu`)

## Cons
- Very young with breaking changes: first released September 8, 2026; the Python framework and per-platform engines were deprecated on November 4 in favor of `edge0-infer` (`pre-edge0-infer` tag), and the API/config are still changing
- Quality claims are not independently verified: Qwen/DeepSeek/Claude numbers in the table are Edge0's own internal measurements; for Edge0-120B, the README (51.3 / 75.3) and announcement (53.6 / 81.3) report different scores
- Independent tests are more cautious: CArouter reported on GB10 that 120B tied Qwen3.8-27B on coding (28/50 vs 29/50) while trailing on instruction following (483/541 vs 508) and tool calling (382/500 vs 402), delivering 40 tok/s on single requests; porsync noted the model fit on an RTX 5060 Ti 16 GB but reliable coding remained unsolved (27/50 and 21/50)
- Hardware/OS limits: 145B/120B only supports Linux/Windows + NVIDIA CUDA 13 or Apple Silicon Metal; Android/iOS only supports 35B, and 8B lacks a native engine yet; two separate components (edge0-strata + edge0-infer) must be built from source
- "145B on a laptop" framing is incomplete: alongside 24 GB VRAM, it requires ~20–31 GiB system RAM and a fast SSD; insufficient RAM forces `--mmap-experts`, hurting speed
- License pitfalls: while code is Apache-2.0, Edge0 model weights ship under "Edge0 Community Model License 1.0"; selling models, paid inference services, and standalone commercial coding/office assistants require separate written permission, and upstream Qwen terms also apply
- Known open bugs: Metal release exiting during prefill on M2 Ultra (#322), crashes on Windows with tool-calling requests (#244), Windows blocking unsigned executables (#207), pending AMD/Vulkan support (#197), and iOS sample app freezes (#363)

## Repo health
- **Live 2026-12-21:** Last commit: 2026-12-01 · Stars: **11,248** · Open issues/PRs: 15 · Latest release: **v0.3.2** (2026-11-28)
- Assessment: active — created September 8, 2026, ~11.2K stars in ~3.5 months; 5+ releases and nearly daily commits over the past 2 months, though the last commit was 20 days ago, open issue count is low, and issues mostly concern platform/performance reports
- Other: 1,505 forks · 666 watchers · 1 open PR · default branch `main` · Windows/macOS app on GitHub Releases

## Best practices
- **First trial (single NVIDIA card):** Clone the repo, follow the Linux/Windows build steps for `edge0-strata` followed by `edge0-infer`; pass a model folder (e.g., `Edge0-145B-q3k`) directly to `edge0-infer serve --model ...`, verify `Listening: http://127.0.0.1:8000`, and run a smoke test with `curl` using model name `edge0_145b`.
- **If memory is tight:** Tune `--vram-reserve-mib` and `--expert-cache` via `args` in `model.json` first; if RAM does not exceed 20 GiB, use a static `expert-profile.bin` with `--resident-budget-gib 20 --mmap-experts`; with a second NVIDIA card, add `--peer-device 1 --peer-reserve-mib 1024 --peer-slots 0` and launch via `serve/server.py --config`.
- **Measure quality yourself:** Do not rely solely on the README table—benchmark 120B and 145B against Qwen3.8-27B (llama.cpp/Ollama) on your own 10–20 task coding/tool-calling suite, watching closely for instruction-following and spurious tool-call errors.
- **Pre-production license check:** If planning a commercial product or customer-facing inference service, have legal review the Edge0 model license and upstream Qwen terms; for internal use/research only, read `licenses/edge0-model/`.
- **Upgrade discipline:** Because configuration changes between versions, pin a working version (tag/commit); run `ctest --preset cpu -L "L0|L1"` on your build and verify platform bugs from open issues (#322, #244) on your hardware.

## Alternatives
- **llama.cpp / Ollama** — if the model fits in memory (≤32B class) or <35B suffices: mature, easy to set up, broad hardware support
- **vLLM / SGLang** — for server-class GPUs and high concurrency; no need for desktop weight streaming
- **Strata (Niko1221) / other GGML-based engines** — the foundation Edge0 forked from; fewer layers if you do not need Edge0's own models and latent MoE support
- **MLX / MLX-LM (Apple Silicon)** — for models that fit in Mac memory alone; Edge0's Mac path is also Metal/MLX-based
- **Qwen3.8-Flash-Next / Qwen3.8-27B directly** — quality baseline and smaller model reported in independent tests to match or beat 120B

## Verdict summary
- ✅ **Use:** You want to try a 120B–145B-class sparse model on an existing single 24 GB NVIDIA card or 64 GB Apple Silicon Mac; you are experimenting with local/offline agents and research; and you accept breaking changes and the responsibility of building and benchmarking it yourself.
- ❌ **Skip:** You need a stable, low-maintenance inference server; a ≤32B model is sufficient; procurement requires independently verified benchmarks; you plan to build a commercial coding/office assistant or paid model service (requires separate license permission); or you need 120B+ on AMD GPUs only or non-ARM Windows/Android.
