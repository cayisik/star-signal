# z-image-turbo-pascal-4gb (Sınırsız Foto) — A fully benchmarked Windows package running Q8_0 Z-Image-Turbo on a 4 GB Pascal GPU

**Repo:** https://github.com/alexturkey/z-image-turbo-pascal-4gb · **Language:** Python (setup/generation scripts; engine C++/CUDA patches) · **License:** Apache-2.0 (engine patches MIT)

## What does it do?
A Windows setup that runs Z-Image-Turbo (6.6 GB Q8_0 GGUF) at full quality and 768x1344 resolution on a 4 GB VRAM GTX 1050 Ti. With three patches added to the stable-diffusion.cpp engine (running refiner blocks once per step, cuDNN float32 VAE, single-tile image decoding attempt), per-image generation drops from 261.6 s to 193–228 s, and the VAE stage drops from 23–36 s to 8–16 s. Every claim is tied to `run.json`, `PIXEL_SHA256`, and proof logs in the repo; the same seed produces the exact same pixels.

## Use cases
- Generating images locally on an existing 4 GB NVIDIA laptop without going to the cloud.
- Workflows requiring local/offline execution (images and prompts never leave the machine).
- Repurposing older/budget hardware: 1050 Ti + 16 GB RAM.
- Reproducible generation with the same seed; verifying output via pixel hash.
- A benchmark reference for anyone wanting to try Z-Image on 4 GB VRAM; adapting engine patches to their own GPU.
- Step-by-step setup with a coding agent like Claude Code/Codex/Cursor.

## Pros
- **Rare and measured combination:** 4 GB GPU + Q8_0 (full quality) + 768x1344. GPU peak is 3057–3059 MiB/4096, time 193–228 s, VAE 8–16 s; without dropping down to Q3/Q4.
- **Evidence discipline:** every line is backed by a command and file; `run.json` (stage timings, `vae_path`, command), `PIXEL_SHA256`, `compare.py`, and 300 KB engine logs are in the repo.
- **Reproducibility:** the same seed + same VAE path yields identical pixels (`SAME_PIXELS` across two pairs of independent runs); even HDD vs. SSD differences were tested.
- **Honest limitation list:** explicit "not measured" labels, others' work credited in `RELATED.md`, and clear notes that PSNR is measured against its own CPU decode.
- **Setup automation:** two commands; `models.lock.json` is sha256-pinned, interrupted downloads resume from `.part`, plus a Preflight block and `ERROR: ... Fix: ...` lines.
- **Genuine engine contributions:** refiner deduplication (steps 2–8 ~1.3 s faster, identical pixels), cuDNN F32 VAE (PSNR 38–43 → 71–73 dB), single-tile VAE; 12 MIT-licensed patches with documented application order.
- **Agent-friendly and multilingual:** `AGENTS.md` + `AGENT_METHOD.md`, README in 30 languages, issue/PR templates, Apache-2.0 + NOTICE.

## Cons
- **Single hardware, single OS:** strictly GTX 1050 Ti 4 GB + Windows 10/11. No Linux, macOS, AMD, or Apple Silicon; AMD/Linux community testing is separate and uses the unpatched upstream engine. The only open issue (#4) asks about the Draw Things path on Apple M4 Pro and remains unanswered.
- **Slow:** 3–4 minutes per image; 8 steps, cfg 1.0, euler/simple are fixed and cannot be lowered (the model is distilled for 8 steps). Batch jobs require an overnight queue.
- **Exhausts system RAM:** the engine holds ~10.7–10.9 GB RAM, dropping free RAM to 418–545 MiB; the machine is unusable for other tasks while running. Systems under 16 GB RAM were not tested.
- **Heavy setup:** ~12.2 GB download, 29 minutes measured install time, ~14 GB free disk space. SSD is required; HDD runs measured 325–378 s per image.
- **cuDNN license:** downloaded by default under NVIDIA's EULA; users who decline fall back via `--no-cudnn` to the old slow VAE path (VAE 23–36 s).
- **Engine locked to sm_61:** other GPUs require compiling CUDA yourself (CMake + CUDA 12.8 + cuDNN); most patches are Pascal-specific and portability isn't guaranteed.
- **Young and single maintainer:** created November 14, 2 days old, 6 commits; the sole external issue is unanswered, no proof of production use. The 30-language READMEs are AI-assisted translations, risking drift.
- **Narrow quality evaluation:** PSNR is measured against the engine's own CPU decode rather than an independent reference; prompt adherence is partial, and in-image text or real-world scenes were not evaluated.

## Repo health
- **Live (2026-12-03):** Stars: **206** · Forks: **42** · Open issues/PRs: **0** · Last push: 2026-11-28 · Latest release: **v0.3.0** (2026-11-25)
- Last commit: **November 16, 2026** (`53b524f`) · Stars: **123** · Forks: 21 · Open issues: **1** (#4) · Latest release: **v0.2.0** (November 14; engine zip has 85 downloads)
- Created: November 14, 2026 · 2 days · 6 commits · 187 files · 2.6 MB · 89 KB Python
- Assessment: **active and new** — daily commits, rapid documentation, 21 forks; lacks independent verification and maturity

## Best practices
- **Scenario:** Is my GPU compatible? → **How to use:** Run `nvidia-smi --query-gpu=name,memory.total --format=csv` first; if it's not a 4 GB Pascal card, skip the 12 GB download and follow the path in `docs/OTHER_GPUS.md`.
- **Scenario:** Clean install → **How to use:** Empty folder, SSD, and ~14 GB free space; keep browsers/OBS closed during setup. If interrupted, re-run the same command to resume from `.part`; do not manually edit hashes in `models.lock.json`.
- **Scenario:** I don't accept the cuDNN license → **How to use:** Run `python scripts/setup.py --no-cudnn`; everything still works, though VAE stays on the legacy path (VAE stage rises to 22–36 s).
- **Scenario:** Verifying generation → **How to use:** Use `prompts/*.txt` + a fixed seed; compare `stages.vae_path` and `PIXEL_SHA256` in `run.json` against `docs/MEASUREMENTS.md`; if there is a discrepancy, compare the two images with `scripts/compare.py`.
- **Scenario:** Batch generation → **How to use:** One image at a time (a second job causes OOM/slowdowns), set up an overnight queue, move each output out of `outputs/`; do not use the machine for other work.
- **Scenario:** Different GPU → **How to use:** Don't try adapting the scripts; invoke `sd-cli` directly (`docs/OTHER_GPUS.md` §3) or build for your architecture using `docs/BUILD.md`.

## Alternatives
- **stable-diffusion.cpp (upstream `sd-cli`)** — Linux, AMD/Vulkan, Metal; unpatched and slower, but not tied to a single platform.
- **ComfyUI + GGUF** — node-based workflow, LoRA/ControlNet; VRAM management on 4 GB is manual and not as thoroughly benchmarked as this repo.
- **Draw Things (macOS/iOS)** — Z-Image Turbo 6-bit on Apple Silicon; the replacement path on macOS (issue #4).
- **wan22-pascal-4gb** — video model by the same author; if you are generating video.
- **Cloud GPUs (RunPod, Replicate, fal)** — speed and scale; no local privacy or zero cost.

## Verdict summary
- ✅ **Use:** You have a Windows laptop with a 4 GB Pascal GPU (1050 Ti class) + 16 GB RAM, 3–4 minutes per image is acceptable, and local/free generation with measured, reproducible output matters.
- ❌ **Skip:** You target non-Windows/non-NVIDIA platforms (macOS, Linux, AMD); you need second-level generation speed; you plan to use the machine for other tasks while running; you want a production SLA or long-term support; or you don't want to deal with C++/CUDA builds for a different GPU.
