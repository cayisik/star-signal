# firing-order — a single-file engine-sound lab you drive from the terminal, simulating every sound live in C++ with no samples

**Repo:** https://github.com/Meenic/firing-order · **Language:** C++ · **License:** MIT

## What does it do?
Firing Order is a terminal toy/simulator (at least 80×24) where you rev an engine as if driving a real car; every sound is simulated live in C++ 96,000 times a second instead of played from recorded samples — cylinder volume, pressure, temperature, valve timing, combustion, exhaust pressure waves and gearbox/clutch load are modelled. The V8 burble emerges from its firing order and the boxer rumble from unequal header lengths. The same single source file can be embedded as a library in your own game, and it can render WAV files.

## Use cases
- Revving in the terminal: pedals, gears, clutch, launch control, automatic gearbox/auto-drive, and moving the microphone position
- Touring the engine catalogue: V8/V10/V12, turbo six, rally five, 1.9 TDI, superbike four, rotary, semi-truck diesel, radial aircraft and fighter-plane V12
- Rendering sound files: `./firing-order --render 6 v10.wav 30`, the same engine from the cabin microphone, or the whole catalogue at once (`--render-all`)
- An engine-sound engine for your game: include the single file with `FIRING_ORDER_NO_APP` and fill audio buffers on the audio thread (`hold`/`render`, lock-free, no allocation)
- Adding your own engine: copy an entry in `makeEngines()` and change firing order, displacement, pipe lengths and redline
- Gamepad driving on Windows: Xbox/DualShock mappings over XInput, with analogue gas/brake/clutch

## Pros
- Physics, not samples: 96,000 simulations per second, so characterful sounds like burble, rumble and misfire fall out of firing order and exhaust geometry — new engines sound consistent too
- One file, zero third-party libraries: a CMake build or a one-line compile (Linux g++, macOS clang++ with AudioToolbox, Windows cl) is all you need, optimisation warning and a `--test` self-check included
- An embedding API documented in practice: audio-thread rules, the no-locks/no-allocation warning, `warmStart`, `click` (gear sound) and `setFiring` (misfire) come with example code
- Practical platform coverage: ready builds for Windows/macOS/Linux, each small and dependency-light, with the Linux ALSA (libasound2) note and terminal-keyboard caveats stated
- Community and release discipline: 14 contributors, 88 forks, 482 stars; created December 23 with v1.4.0 on December 26, plus ROADMAP.md and CONTRIBUTING.md in the repo
- Honest limits: "the physics is simplified — the aim is believable sound, not engineering accuracy" is stated plainly in the README

## Cons
- Unsigned: macOS needs `xattr -c firing-order` once, and Windows asks you past SmartScreen ("More info" → "Run anyway") — no Gatekeeper/certificate trust
- Terminal friction: you need at least an 80×24 terminal, and on Linux/macOS one that reports key releases (kitty/Ghostty/foot class); terminals that cannot hold two keys at once lose launch control
- Very young, pace concentrated: created December 23 at v1.4.0; the README says Claude Opus 5.6 wrote and tested the code from prompts and tuned it by measurement because it cannot hear — sound taste is not objective
- An unoptimised build may be too slow: live sound wants `-O2` (the README warns), and ignoring the audio-thread rules when embedding risks dropouts/crackle
- Open issues are live: 3 open issues, and the roadmap may hold unshipped promises; gamepad support outside Windows is not documented
- The single-file ceiling: the same simplicity is the limit — large engine detail and new platform audio backends risk bloating the one file

## Repo health
- **Data as of 2026-12-27:** Stars: **482** · Forks: **88** · Open issues: **3** · Last commit: [2026-12-27](https://github.com/Meenic/firing-order/commit/2c9e30d9bfacd1dd0361341036bdf7c3bc95d440) · Latest release: [v1.4.0](https://github.com/Meenic/firing-order/releases/tag/v1.4.0) (2026-12-26) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/Meenic/firing-order)
- Assessment (2026-12-27): **active** — created December 23, v1.4.0 on December 26 and a new commit on December 27; with 14 contributors and 88 forks this is the busiest community of the five repos here.

## Best practices
- **Scenario:** First run and a sound check → **How to use:** Unpack the release, run `./firing-order` in a terminal of at least 80×24, press `G` (automatic gearbox) and hold `W`; on macOS run `xattr -c firing-order` first, on Windows pass SmartScreen deliberately
- **Scenario:** Adding your own engine → **How to use:** Copy a `makeEngines()` entry, change firing order/displacement/pipe lengths/redline (loudness sets itself), then verify with `--list` and `--test`
- **Scenario:** Rendering a WAV → **How to use:** Use `--render <n> out.wav <secs>` for one engine, set the cabin parameter to `2` for the in-car mic, or run `--render-all sounds 30` for the whole catalogue
- **Scenario:** Embedding it in your game → **How to use:** Include the file with `FIRING_ORDER_NO_APP`, construct the engine off the audio thread, call `warmStart` once, then write `rpm/gas` atomics from your car and call `hold` + `studio.render` per callback (no locks, no allocation)
- **Scenario:** Pedals do not all work in your terminal → **How to use:** Switch to a key-release-reporting terminal on Linux/macOS (kitty/Ghostty/foot, or WezTerm with `enable_kitty_keyboard = true`); otherwise understand why launch control is unavailable

## Alternatives
- **Recorded engine sample packs / sound mods** — if you want ready-made, realistic engine audio for a game video; no live-simulation parameter control
- **Vehicle sims such as BeamNG.drive or Assetto Corsa** — if you want full car physics and tracks; no single-file embeddable engine-sound core
- **Your own DSP synthesis (e.g. Faust-based)** — if you must facet engine sound entirely into your own pipeline; you pay the cost of building firing-order/exhaust physics from scratch
- **Loop/sample-based engine-sound engines** — if you want a fast prototype with WAV loops; no live behaviours like misfiring combustion

## Verdict summary
- ✅ **Use:** If you want to rev from the terminal with a real driving feel, render WAVs, or embed the single-file C++ engine sound in your game — and experiment with new engines by parameter.
- ❌ **Skip:** If you expect a signed, corporately supported product; if you need sound taste proven by objective tests; or if you cannot accept the small terminal/gamepad friction.
