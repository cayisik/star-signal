# inferrax — an independent Rust + Metal 4.1 LLM inference and serving engine for Apple Silicon that runs 95B MoE models in ~23 GiB RAM with no Python, MLX runtime, or llama.cpp (formerly inferrex)

**Repo:** https://github.com/erfanzar/inferrax · **Language:** Rust · **License:** MIT

## What does it do?
Inferrax is an independent Rust and Metal inference engine for Apple Silicon macOS (inference — running a finished model): it reads MLX SafeTensors, pre-packed `.rax` checkpoints and Hugging Face repos directly, with no Python, MLX runtime or `llama.cpp` dependency. It serves OpenAI- and Anthropic-compatible endpoints and runs 95B-A7B MoE (mixture-of-experts) checkpoints in roughly 23 GiB of unified memory with zero macOS swap. Development and benchmarks center on Apple M5 Max/Pro (Metal 4.1 NAX); M1-M4 coverage is still being hardened.

## Use cases
- Running a large MoE on a small Mac: serve a 95B-A7B checkpoint with `--quant mxfp4 --expert-cap 19g` in about 23 GiB peak on a 32-36 GiB machine, with no swap
- Feeding coding-agent CLIs a local model: `inferrax launch claude|codex|opencode|hermes|xerxes --model ...` — server in the background, agent attached
- Fast local chat/server: `serve` with OpenAI (`/v1/chat/completions`) and Anthropic (`/v1/messages`) endpoints, vision input, and prefix-cached multi-turn sessions
- Packing models: `pack` any directory or HF repo into a pre-quantized single-file `.rax` checkpoint, `inspect --verify` with SHA-256 checks, `push` to the HF Hub
- Verified speculation: DFlash2/MTP draft heads — up to 321 tok/s claimed on Qwen4-35B-A3B with INT8 KV
- Benchmarking/auditing: built-in `bench` microbenchmark; `BENCHMARKS.md` documents the MLX/LM Studio methodology and reproduction commands

## Pros
- The memory bound is a real feature: the bounded SLRU expert pool runs a 46.55 GiB checkpoint at 23.19 GiB peak, and tighter caps trade throughput smoothly instead of OOMing or swapping (0 B swap claimed across all sweeps)
- Independent stack: a pure-Rust HF client (Range resume, HF cache reuse, `--offline`) and direct MLX SafeTensors reads — no Python, MLX or llama.cpp in the path
- Deep platform optimization: Metal 4.1 NAX16/NAX64, grouped-MoE kernels, overlapped I/O; 2.2-3.9x decode-speed claims over MLX on M5 Max are documented with methodology
- The `.rax` format: 256-byte-aligned, embedded config/tokenizer/vision assets and SHA-256 header/payload/tensor checksums, with zero requantization on load
- Agent launchers: automatic ephemeral ports, non-destructive config merging for claude/codex/opencode/hermes/xerxes, background serving, and a live telemetry HUD
- MIT license, 317 tests (265 + 52 surgecore), native vision encoding via ImageIO/CoreGraphics, and reproducible benchmark scripts

## Cons
- Very young and single-contributor: created 22 December 2026, v0.1.1 on 26 December; 1 contributor, 20 open issues — maintenance rests on one person and 0.1.x is a weak maturity signal
- Apple Silicon macOS only: Metal 4.1 is the main path; Metal 4.0/3.2 fallbacks and community M2 Pro reports exist, but M1-M4 hardware coverage is "still being hardened" — no CUDA, Linux or Windows
- Inference only: no training or fine-tuning, and only a set of architectures is supported (Inkling-2, Mistral Large 5, Qwen4 MoE, Qwen3.5/Qwen3-Next) — a new architecture means waiting
- Claims are M5 Max-bound: speed/memory numbers were measured on a 64 GiB M5 Max; your own Mac may not match, and long context (120K) still peaks around 25-28 GiB
- Renamed project: the `inferrex` name in task lists now redirects to `inferrax`; old links and setup steps can confuse
- Distribution maturity: you build with `cargo build --release --locked`; no signed ready-made package or automatic update is documented

## Repo health
- **Data as of 2026-12-27:** Stars: **916** · Forks: **69** · Open issues: **20** · Last commit: [2026-12-26](https://github.com/erfanzar/inferrax/commit/122c14fdf2414d1f97b5277ca21e477320c1ff1d) · Latest release: [v0.1.1](https://github.com/erfanzar/inferrax/releases/tag/v0.1.1) (2026-12-26) · Last push: 2026-12-26 · Archived: no · [GitHub](https://github.com/erfanzar/inferrax)
- Assessment (2026-12-27): **active** — created 22 December with v0.1.1 out on 26 December; a single contributor at 0.1.x maturity keeps the tempo on one person.

## Best practices
- **Scenario:** Serving a 95B MoE on a 32 GiB Mac → **How to use:** Start with `--quant mxfp4 --expert-cap 19g --max-model-len 131k`; watch peak memory in the HUD/`phys_footprint` and compare cap-versus-speed against the `BENCHMARKS.md` tables
- **Scenario:** Running a coding agent on a local model → **How to use:** `inferrax launch claude --model <model> --max-model-len 131k --kv-cache int8`; the server runs in the background, the agent keeps its own config, and shutdown is clean
- **Scenario:** Moving a model as one file → **How to use:** `pack <dir> --out model.rax --quant mxfp4`, verify with `inspect --verify`, then `push` to HF Hub
- **Scenario:** Checking quantization quality → **How to use:** Measure with `examples/quant_kld.rs` against the MLX BF16 reference; do not go MXFP4 in production without seeing the KLD gap versus INT8-row
- **Scenario:** Testing the speed claims on your own machine → **How to use:** Run `bench` and `benchmarks/compare.py` as-is; M5 Max numbers are not a promise for your hardware

## Alternatives
- **Apple MLX (+ mlx-lm/mlx-vlm)** — if you want the mature engine with the widest community and machine support; but full-model loading a 95B checkpoint takes 42.6 GiB and swaps, with no bounded expert residency
- **LM Studio (Splash/oMLX)** — if you want a finished app with one-click model management; top speeds are close in some scenarios, but loads are slower and caps cannot be pushed as far
- **llama.cpp** — if you need the GGUF ecosystem, Linux/Windows/CUDA and the widest architecture support; it cannot read MLX SafeTensors directly and lacks Mistral Large 5 for now
- **Ollama** — if you want one-command install and a model library; there is no bounded expert cap for large MoEs and no Metal 4.1 NAX path

## Verdict summary
- ✅ **Use:** If you are on Apple Silicon — especially a 32-36 GiB Mac — and want a 95B MoE running without swap, or local-model harnesses for claude/codex/opencode, and you will verify the benchmarks on your own machine.
- ❌ **Skip:** If you need Linux, Windows, CUDA or Intel Macs; would trust M1-M4 in production as-is; expect a signed package with automatic updates; or need training or an unsupported architecture.
