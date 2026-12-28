# kimi-k3-in-c — Portable C99 inference engine that fits and runs Kimi K3's 2.78-trillion-parameter model in 8 GB RAM on a single CPU

**Repo:** https://github.com/FareedKhan-dev/kimi-k3-in-c · **Language:** C · **License:** Apache-2.0

## What does it do?
Runs Kimi K3's 1.56 TB (2.78T-parameter) official checkpoint on a single CPU with as little as 8.24 GB RAM by exploiting Mixture-of-Experts sparsity. Because only 16 of the 896 experts fire per token, expert weights are never loaded into RAM; they are read and multiplied directly in 4-bit packed form from NVMe. The engine compiles from 6 C files + libm/OpenMP into a ~176 KB binary, with no BLAS, frameworks, or GPU. The same model produces bit-identical output at every memory budget—more RAM only increases speed.

## Use cases
- Running a giant model in the background on an ordinary 8 GB RAM laptop in a quiet/offline environment with a "let it generate an answer over a day" mindset (edge case)
- Learning MoE routing, MLA/KDA attention, MXFP4 weight packing, and NVMe streaming idioms at the byte level (README Part II reads like a full textbook)
- Choosing a `--preset` tailored to your hardware and benchmarking on high-end 32 GB+ RAM laptops or 64–128 GB workstations where speed scales as more weights fit in RAM
- Trying XTML chat-format inference in an offline/air-gapped environment with no internet dependency
- Using the C99 inference kernels (AVX2/NEON, KDA/MLA, safetensors reader) as a reference in your own project or using the test gates (`make test`) to validate your own port

## Pros
- Zero dependencies: compiled engine is ~176 KB, libm + OpenMP only; `make -j && make test` runs all gates in a minute without downloading weights or needing PyTorch
- Memory as a "dial", not a "floor": the 8 GB laptop preset runs at ~26.5 s/token, while the 128 GB+ server preset hits ~5.6 s/token; output is byte-identical at every budget
- Sparsity + 4-bit packing: 1.45 TB of expert weights never enter RAM and are multiplied directly from their packed representation; the dense trunk streams layer by layer
- Portability: Linux x86-64 reference; macOS/arm64 (NEON) and Windows/x86-64 (MinGW-w64) ports verified in v2.0.0; XTML chat mode, `ultra` preset, cgroup-aware memory admission
- Transparent evidence: every measurement is reproducible under `docs/data/` (e.g., `tools/sim_cache.py`); `k3-doctor.sh` recommends a preset based on your machine's RAM
- Apache-2.0 and broad contributor pool: 2,000+ forks, community-contributed macOS/Windows/NEON ports, and "how this project works" write-ups

## Cons
- Very slow in practice: ~26–33 s/token (~0.03 tok/s) on the 8 GB `laptop` preset, and still ~5.6 s/token even on the 128 GB `server` preset; a feasibility demonstration, not an interactive chat backend
- The real bottleneck isn't RAM, it's disk: ~1.56 TB checkpoint + ~109 GB packed trunk requires ~1.7 TB of free, fast local NVMe; on a slow disk, the bottleneck shifts entirely to storage
- Reference implementation, not production infrastructure: no HTTP server, tool calling, vision, context compaction, or chunked prefill; 32,768-token context cap, batched greedy decoding (temperature/top-p opt-in only in chat)
- No non-RAM path for speed: no GPU path or CUDA/Metal support; memory savings rely on architecture-specific custom kernels (KDA/MLA, 4-bit), CPU instructions (AVX2/NEON), and layout (`O_DIRECT`)
- The README is a massive research paper; finding the exact right command on the first try (trunk, tok, preset, prompt-file) is tough, and forgetting `--trunk` spikes memory to ~113 GB
- Verification is limited to self-consistency: byte-identical output validates the implementation, with no independent quality benchmarks for actual model accuracy; produces raw continuation on long, complex prompts
- Ambiguous community expectations: HN/Reddit feedback centers on "impressive engineering, but electricity costs exceed API fees" and "the 8 GB claim is misleading—the real requirement is 2 TB of disk"; even the author's own notes say "I built this to understand it, not to use it"

## Repo health
- **Data as of 2026-12-22:** Stars: **13,435** · Forks: **2,086** · Open issues/PRs: **8** · Last commit: **2026-11-16** · Latest release: **v2.0.0** (2026-11-15) · Last push: 2026-11-16 · Archived: no
- Assessment (2026-12-22): **maintained** — Last commit 2026-11-16, latest release v2.0.0 came out on 2026-11-15; dropped from active to maintained class as the 30-day threshold passed, only 8 open issues.

## Best practices
- **Verify weightless first:** Run `make -j && make test`; don't start downloading 1.56 TB until you see "ALL WEIGHTLESS TESTS PASSED". This proves in 1 minute that the engine matches the reference and your compiler generates AVX2/NEON properly.
- **Pick a preset for your hardware:** Run `./scripts/k3-doctor.sh` and copy the command recommended for your RAM/disk measurements; set expectations to ~30 s/token on 8 GB, or play with `--preset server` for ~5.6 s/token if you have 128 GB+. Never forget the `--trunk` directory (otherwise the entire trunk loads into RAM, ~113 GB).
- **Use the right path for chat:** Instead of raw continuation, pass `--chat` to enter the XTML REPL; pass Turkish/Unicode prompts via `--prompt-file` rather than `--prompt` (shells re-encode `argv`).
- **Tune memory budget by measuring:** Instead of just `--preset`, experiment with explicit flags like `--ram`/`--cache` and compare peak RSS and disk wait time in the `run report` output; gains aren't linear, and past a point the expert cache degrades to worst-case behavior.
- **Take storage seriously:** Keep the checkpoint on a fast NVMe drive with no other heavy I/O on the same physical disk; don't bother testing without 1.7 TB of free space and high random-read throughput (the community suggests RAID 0).
- **Attribution/disclosure:** Keep the Apache-2.0 notice if you use the README's architecture write-up or `docs/data/` measurements in your own articles; take issue #116 seriously regarding private security vulnerability reporting.

## Alternatives
- **llama.cpp / Colibri** — if you want daily-driver usability with hybrid GPU/CPU execution, GGUF quantization, and broad model support; ready-made and faster for K3
- **vLLM / SGLang / Hugging Face** — if you want to serve thousands of tokens per hour on a real GPU cluster like 32×H100 (K3's intended path)
- **AirLLM / Turbo-Fieldfare / sparse_transformers** — if the sole goal is "sparking" a large model on an 8 GB device; more mature libraries with a Python ecosystem
- **Hosted Kimi K3 API** — if you only need occasional queries; cheaper than electricity + 1.7 TB of NVMe, with no hours/days of waiting
- **waste (sqliteai)** — a community alternative reported to hit higher speeds (0.5+ tok/s) on MacBooks; this repo stands out for its C99 port and educational depth

## Verdict summary
- ✅ **Use:** If you want to learn byte-by-byte how the model is squeezed into memory; if you have 8 GB+ RAM and ~1.7 TB of NVMe and want a "slow but offline giant model" running in the background; if you're looking for a verified reference and test gate for your own C/AVX2/NEON inference port.
- ❌ **Skip:** If you want interactive chat, agent/tool use, or production serving (no HTTP, tools, vision, or chunked prefill; 0.03–0.18 tok/s); if you're on a machine without a disk or without 1.7 TB of free space; if you want fast local K3 on GPU (Colibri / GPU vLLM); if you're just browsing to see if it "flies" without spending time to learn.
