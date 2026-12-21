# earshot — CPU-only audio analysis and sound synthesis toolkit that gives coding agents "ears"

**Repo:** https://github.com/Leonxlnx/earshot · **Language:** Python · **License:** MIT (models: CLAP Apache-2.0, AST BSD-3-Clause)

## What does it do?
AI agents can generate images and code, but they cannot "hear" the audio they produce. earshot describes an audio file in words (`describe`), measures how well it matches a description (`match`/`rank`), finds the best moment in a long recording (`find`), distinguishes real recordings from code-synthesized audio (`realness`), and produces a listening transcript and video-sync check for a film soundtrack (`timeline`/`critique`). It also generates custom sound effects from code (`forge`) and converts a recording back into reproducible code (`fit`). It runs entirely on CPU as a CLI, Python API, and MCP server.

## Use cases
- Selecting, matching, and checking sync for sound effects in game or product launch videos.
- Measuring the quality of agent-generated UI sounds (keystrokes, clicks, notifications).
- Finding timestamps where a specific sound occurs in long recordings; marking cues for podcast/video editing.
- Distinguishing code-synthesized audio from real recordings (licensing/provenance triage).
- Storing sound effects as code and generating them deterministically (instead of a binary audio library).
- Adding "ears" to agents like Claude Code or Codex over MCP.

## Pros
- **Measurable accuracy:** Validation metrics are documented in the README alongside their commands (125 held-out recordings: "strong" verdict yields 98% correct category, 61% exact variant; realness ROC-AUC 0.92; 93% SFX detection in video).
- **Fully local and CPU-only:** No GPU required; two open models (~1.1 GB) are downloaded once and loaded from cache; no Hub calls during scanning, and `EARSHOT_OFFLINE=1` enforces full offline mode.
- **Agent integration:** MCP server, Python API, CLI, and a `skills/` directory; agents can read structured "evidence" about audio.
- **Sound synthesis side:** `forge` offers a 252-sound bank and kit presets built from DSP blocks; `fit` converts recordings to code; everything is version-controlled with no binary files.
- **Honest boundaries:** Taste/emotion, copyright/provenance, speech content, and frequencies above 14 kHz cannot be evaluated, and these limits are explicitly stated.
- **MIT code, attributed models:** Licenses for CLAP and AST are stated separately; tests and eval scripts are included in the repo.

## Cons
- **Solo developer and maintenance pause:** 40 commits, 1 contributor; last commit on **October 22, 2026**, with no updates for 14 days. 10 open PRs have piled up.
- **Audio quality is subjective:** The tool can measure "category" and "variant" distinctions, but cannot judge good vs. bad, brand tone, or creative fit; the launch scorecard only describes 7 reference films.
- **Model limitations:** Frequencies above 14 kHz, speech content, and event tags inside dense mixes are unreliable; first run requires a ~1.1 GB model download and CPU analysis is relatively slow.
- **Setup friction:** Requires Python 3.10+, ffmpeg/ffprobe, and torch CPU wheels; venv paths differ on Windows; MCP may require adjusting client timeouts.
- **Not production audio:** `forge` performs signal synthesis; it cannot replace real instruments or recordings and is unsuitable for musical production.
- **No GUI:** Output is terminal/JSON; there is no visual listening interface for design teams (the gallery is a static page).

## Repo health
- **Live (2026-12-03):** Stars: **6,351** · Forks: **468** · Open issues/PRs: **3** · Last push: 2026-11-22 · Latest release: **v1.0.0** (2026-11-20)
- Last commit: **October 22, 2026** · Stars: **3,921** · Forks: 248 · Open issues: **4** · Open PRs: **10** · Merged PRs: 3
- Latest release: **v0.4.0 (October 22, 2026)**, 3 total · 40 commits · 1 contributor · 5,751 downloads
- Assessment: **stalled / early** — shipped quickly after the initial release, then stopped; PR queue has backed up.

## Best practices
- **Scenario:** Verifying an agent's sound selection → **How to use:** Run `earshot match file.ogg "deep thocky mechanical key sound" --alts "..."` to inspect the verdict and z-score; don't rely on a "strong" verdict alone—compare against alternatives.
- **Scenario:** Video sync → **How to use:** Use cut/cue matches in `timeline` output and the "FIX FIRST" items in `critique`; don't generalize the launch scorecard without adapting it to your genre.
- **Scenario:** Offline/data privacy → **How to use:** Pre-fetch models with `earshot doctor --fetch`, then set `EARSHOT_OFFLINE=1`; if the cache is corrupted it errors out instead of silently re-downloading.
- **Scenario:** Agent integration → **How to use:** Register MCP with `EARSHOT_THREADS=3` and increase `MCP_TIMEOUT` for first-call model loading; pass your API key via an environment variable for `llm_critique`.
- **Scenario:** Sound bank → **How to use:** Generate effects by ID with `earshot sfx`/`kit`; keep the output in your repo as code and don't commit binary audio files.

## Alternatives
- **CLAP/AST directly** — lower level; you build the measurement and verdict layer yourself.
- **AudioSeek / audio search models** — semantic search across large libraries; lacks agent integration and synthesis.
- **iZotope RX / Izotope** — professional audio repair and analysis; paid, GUI-only, not agent-friendly.
- **FFmpeg + loudness tools (ebur128)** — sufficient for metering; no semantic matching.
- **Sonic Pi / SuperCollider** — code-based sound synthesis; no analysis or evaluation layer.
- **Freesound + human ear** — manual selection; does not scale.

## Verdict summary
- ✅ **Use if:** You have an agent-assisted audio/SFX workflow; local, CPU-only execution is required; you want to automate measurable checks like sync, loudness, and matching; or you want to build a code-based sound bank with `forge`.
- ❌ **Skip if:** You expect the agent to make creative sound design decisions; speech/music analysis or content above 14 kHz is critical; you need an actively maintained project (no commits in 14 days); or you want a GUI audio editor.
