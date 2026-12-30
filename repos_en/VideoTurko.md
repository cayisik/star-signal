# VideoTurko — memory patches and recipes to run the MiniMax H3 video model on a 4 GB GPU

**Repo:** https://github.com/alexturkey/VideoTurko · **Language:** Python (per GitHub; most scripts are PowerShell) · **License:** MIT (code) · model: MiniMax H3 Community License

## What does it do?
Collects small memory/scheduling patches and run recipes for stable-diffusion.cpp so the MiniMax H3 video model (HyperFlow Flash 13.7B Q4_K_M GGUF; text encoder is a separate 32B Qwen3-VL) can run on a 4 GB GTX 1050 Ti. Up to 209 frames (8.7 s, 640x384, 24 fps) of text-to-video in a single pass, and 192 frames for image-to-video. Model weights are not in the repo; the setup script downloads them from the official source with sha256 verification.

**Repository layout.** Of 221 files in the [inspected Git tree](https://github.com/alexturkey/VideoTurko/tree/4b7bbe4872db8d16bae31d144bf2e3fbac653c5d), 53 sit at the root. Leading directories by file count include `patches/` (60), `scripts/` (40) and `docs/` (28). The most frequent extensions under `patches/` account for 29 `.md`, 29 `.patch` and 1 `.txt` files. 27 source files match test naming patterns, including [tests/test_tani.py](https://github.com/alexturkey/VideoTurko/blob/4b7bbe4872db8d16bae31d144bf2e3fbac653c5d/tests/test_tani.py) and [tests/test_kuyruk.py](https://github.com/alexturkey/VideoTurko/blob/4b7bbe4872db8d16bae31d144bf2e3fbac653c5d/tests/test_kuyruk.py). This counts files, not test cases or coverage. There are 2 GitHub Actions definitions. See [.github/workflows/denetim.yml](https://github.com/alexturkey/VideoTurko/blob/4b7bbe4872db8d16bae31d144bf2e3fbac653c5d/.github/workflows/denetim.yml) and [.github/workflows/karsilama.yml](https://github.com/alexturkey/VideoTurko/blob/4b7bbe4872db8d16bae31d144bf2e3fbac653c5d/.github/workflows/karsilama.yml) for triggers and runner environments.

## Use cases
- Local video generation on low-VRAM NVIDIA cards
- Text-to-video, image-to-video (`-InitImg`), and first-last-frame (FLF) clips
- Experimenting with stable-diffusion.cpp under low memory
- Higher resolution or longer clips via speed profiles (832x480, 896x512, 260 frames)
- Adding your own card's benchmark measurement to the table via PR

## Pros
- True 4 GB target: 209 frames in ~57 min (3414 s), peak VRAM measured at 3777/4096 MiB
- MIT-licensed code; no model weights in the repo, downloads are sha256-verified
- Evidence tags ([measured]/[read]/[guess]) and honest documentation of limits ("clean-root test pending")
- Quality gates, automated tests, CI, fixed error codes, and a troubleshooting table
- README in 30 languages, strict policy against degrading quality settings
- Active: commits at review time, 28 contributors, 345 stars

## Cons
- Verified only on a GTX 1050 Ti 4 GB; other cards are community-reported
- No end-to-end test of setup from an empty folder yet ("clean-root test pending")
- Heavy prerequisites: ~29.3 GiB model, ~30 GiB total download, 32+ GiB disk, 16 GB RAM, and ~11 GB free RAM
- Focused on Windows 10/11; Linux is experimental and GPU execution has never been officially tested on Linux
- Very thin VRAM headroom (3777/4096 MiB): even a browser or display load can break a run
- 640x384 / 6-step quality is limited for cinematic expectations; clip-chaining quality for longer films is unmeasured
- Model license is heavily restricted: use/distribution/publishing is prohibited outside the EU, UK, South Korea, and US territories, including generated videos (V.4)

## Repo health
- **Data as of 2026-12-22:** Stars: **363** · Forks: **67** · Open issues/PRs: **0** · Last commit: **2026-12-21** · Latest release: **v0.1.4** (2026-11-27) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and last push 2026-12-21, latest release v0.1.4 (2026-11-27); stars 345 → 363, no open issues/PRs.

**Development history.** The [30 commits examined on the default branch](https://github.com/alexturkey/VideoTurko/commits/4b7bbe4872db8d16bae31d144bf2e3fbac653c5d/) span 3 distinct dates from 2026-12-02 through 2026-12-21. Of these, 4 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

## Best practices
- **Scenario:** First trial on 4 GB NVIDIA + Windows → download into a short path (e.g., `C:\vt`), run `kur.cmd`, verify first with the 56-frame sample prompt (`uret.cmd docs\ornek_istem_R0.txt`), then move up to 209 frames.
- **Scenario:** Card larger than 4 GB → run `scripts\kur.ps1 -Kuru` to see engine selection; on RTX 30/40 series the stock CUDA engine kicks in automatically and is noticeably faster.
- **Scenario:** `blocks.0` / out-of-VRAM error → lower the frame count on the 17k+5 grid, close the browser and second monitor.
- **Scenario:** Video longer than 8.7 s → stay in a single pass; if chaining is needed, plan with `zincir.py`, inspect every seam visually, and check with `dikis_denetim.py`.
- **Scenario:** Speed → speed pack (`-HizPaketi`, `-Profil yuksek832`, etc.), but VRAM headroom is razor-thin; stick to defaults if you want stability.
- **Scenario:** Publishing → label the video as AI-generated; do not publish in the EU, UK, South Korea, and US.

**Worked example.** Increase only frame count in an original trial. Track graphics memory, system memory and elapsed time together. Note when swapping begins before extrapolating to longer clips.

Related source — [ETHICS.md](https://github.com/alexturkey/VideoTurko/blob/4b7bbe4872db8d16bae31d144bf2e3fbac653c5d/ETHICS.md).

## Alternatives
- **stable-diffusion.cpp (upstream, leejet)** — has H3 support and a "running on 4 GB VRAM" wiki; more general with a wider community, but lacks this repo's patches/measurements/recipes.
- **ComfyUI (+ H3 nodes)** — visual workflow and broad ecosystem; requires much more manual effort and tuning at 4 GB.
- **unsloth/MiniMax-H3-GGUF** (Hugging Face) — if you want to try a different quantization better suited to your hardware.
- **8+ GB card or GPU rental (RunPod, etc.)** — if you want faster and longer clips without fighting thin VRAM headroom.
- **Open video models with more permissive licenses such as Wan 2.x** (with ComfyUI) — if MiniMax H3's territorial/output restrictions constrain you; quality and speed differ, compare before choosing.

## Verdict summary
- ✅ **Use:** If you have a 4 GB NVIDIA card, want to try H3 locally on Windows, can comply with the license's territorial/publishing restrictions, and are okay with an experimental project.
- ❌ **Skip:** If you have an 8+ GB card (upstream/ComfyUI is faster), expect a one-click stable setup, live in or plan to publish in the EU/UK/South Korea/US, or want it for production or GPU workloads on Linux (experimental).
