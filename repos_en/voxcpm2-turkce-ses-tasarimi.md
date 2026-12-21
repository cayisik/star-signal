# voxcpm2-turkce-ses-tasarimi — Turkish TTS tool that designs voices from prompts and runs on a 4 GB GPU

**Repo:** https://github.com/alexturkey/voxcpm2-turkce-ses-tasarimi · **Language:** Python (+ Swift) · **License:** Apache-2.0

## What does it do?
A Turkish-focused voice design tool built on VoxCPM2 (a 2B-parameter TTS model). You generate a voice from an English prompt ("a deep-voiced, warm-toned documentary narrator"), pick the variant you like, and have that voice read Turkish text. Its key claim is on the hardware side: with a patched audio.cpp engine, the model fits onto a **4 GB GTX 1050 Ti**. It includes 14 preset voices (7 Turkish + English, French, German, Spanish, Russian, Chinese, and Japanese narrators), reading support in 30 languages, and a UI in 30 languages. Everything runs locally.

## Use cases
- Generating narrator voices for Turkish documentaries, promos, and educational videos.
- Preparing prototype/demo voiceovers without hiring a voice actor.
- Multilingual content: native narrator voices in 8 languages within a single project.
- Cloning your own voice (with permission) for video dubbing — integrates with DubWorld.
- Environments requiring offline operation (without sending audio to the cloud).
- Experimenting with TTS on low-VRAM machines (4 GB target).

## Pros
- **Concrete, documented optimization:** The difference between Q8_0 GGUF (2.95 GB) and bf16 (4.77 GB), per-request KV cache (`VOXCPM2_KV_CAPACITY=auto`), and a table mapping each env var of the patch to what it does are documented in `docs/4gb.md`. The "runs on 4 GB" claim is backed by measurements.
- **Truly tailored to Turkish:** Turkish pronunciation dictionary, 7 preset Turkish voices, and Turkish README and docs.
- **Local and privacy-friendly:** No cloud API; audio and text never leave the machine.
- **Honest engineering notes:** Explicitly states that the model drifts in rhythm past ~30 seconds; solved via sentence-by-sentence generation + fixed reference + seed.
- **Solid documentation set:** `4gb.md`, `linux.md`, `mac.md`, `AGENTS.md`, `ETHICS.md`, `CHANGELOG.md`, and 144 preset prompts (18 roles × 8 languages).
- **Ethical guardrails:** Cloning only with your own voice or explicit permission; the UI requires confirmation; generated output must be labeled as AI.
- **Agent integration:** Claude Code workflow ready via `.claude/skills/ses-tasarimi/SKILL.md`; Apache-2.0.

## Cons
- **Very new and small:** Opened on October 22, 2026 (~10 days), 374 stars, 43 forks, solo developer. No production-proven usage.
- **Narrow hardware claim:** The 4 GB target is for CUDA/NVIDIA. Vulkan on AMD/Intel is still experimental (issue #6), and Apple Silicon lacks CUDA — macOS support is limited.
- **Turkish-first asymmetry:** Supports reading in 30 languages, but preset voices exist in only 8 languages; the Turkish pronunciation dictionary is not applied to other languages, where pronunciation may be weaker.
- **Separate license for the model itself:** The repo is Apache-2.0, but VoxCPM2 weights and third-party components have their own licenses in `THIRD_PARTY.md`; must be checked separately before commercial use.
- **Fixed, limited quality controls:** Fixed at 16 steps and cfg 2.0; narrow tuning range. Tone drift in long single generations is a known limitation, and sentence-by-sentence generation can introduce tonal differences between sentences.
- **Windows-first setup:** `baslat.bat` is the primary path; Linux/macOS are secondary (Dockerfile and `baslat.command` exist but are less tested).
- **No automated quality metrics:** Has 12 test files, but voice quality/naturalness is not measured by objective metrics; evaluation relies on listening tests.
- **Cloning ethics rest on the user:** Guardrails exist, but misuse is technically possible; impersonation, fraud, and deception carry legal risks.

## Repo health
- **Live (2026-12-03):** Stars: **502** · Forks: **73** · Open issues/PRs: **4** · Last push: 2026-11-27 · Latest release: **v0.3.2** (2026-11-08)
- Last commit: **November 1, 2026** (`6a9f0da`) · Stars: **374** · Forks: 43 · Open issues: **4** (all discussion/test threads) · Latest release: **2 releases**
- Created: October 22, 2026 · 208 files · ~12 MB · Python 190 KB + Swift 99 KB
- Assessment: **active and new** — daily commits, rapid documentation; lacks maturity and production proof

## Best practices
- **Scenario:** Running on a 4 GB GPU → **How to use:** Use the Q8_0 GGUF model and `VOXCPM2_KV_CAPACITY=auto`; close VRAM-heavy apps like browsers/OBS, otherwise you will hit OOM.
- **Scenario:** Turkish pronunciation → **How to use:** Use the path where the Turkish dictionary is applied; validate first with a test set of sentences containing loanwords and abbreviations before moving to long texts.
- **Scenario:** Long text → **How to use:** Split the text into one sentence per line; keep the same reference recording and seed fixed. If you notice tone drift, split sentences into shorter chunks.
- **Scenario:** Voice cloning → **How to use:** Only use your own voice or a voice with written permission; do not skip the UI confirmation step, and label the generated material as AI.
- **Scenario:** Commercial use → **How to use:** Read `THIRD_PARTY.md` and the VoxCPM2 weights license; obtain legal sign-off if needed. The repo license (Apache-2.0) alone is not sufficient.
- **Scenario:** Going live → **How to use:** Listen to samples from every batch, check tonal consistency across sentences, and include human (professional) review for critical voiceovers.

## Alternatives
- **ElevenLabs / Azure TTS** — cloud, commercial, high naturalness; data leaves your machine, paid.
- **Coqui XTTS v2** — local, multilingual, cloning-capable; lacks the 4 GB target and Turkish specialization.
- **Piper** — very fast and lightweight on CPU; lower quality and voice design flexibility.
- **F5-TTS / Fish Speech** — open source, strong cloning; higher VRAM requirements.
- **VoxCPM2 (upstream)** — unpatched version; won't fit in 4 GB, but official and up to date.
- **Kokoro / StyleTTS2** — lightweight and fast; no Turkish support or prompt-based voice design.

## Verdict summary
- ✅ **Use:** If you produce Turkish voiceovers, have a ~4 GB NVIDIA GPU, want to run locally/offline, and find the "prompt-based voice design" workflow useful.
- ❌ **Skip:** If you need production SLAs and long-term support (10-day, solo-developer project); if you plan to run on Apple Silicon/AMD; if you haven't clarified the commercial license; or if you intend to use voice cloning without permission.
