# ACE-Music-V1-Flash — Local music generation from descriptions and lyrics

**Repo:** https://github.com/ACE-Music/ACE-Music-V1-Flash · **Language:** JavaScript · **License:** Apache-2.0

## What does it do?
It generates vocal or instrumental tracks from a description and optional lyrics. Playback can start while the model generates the music.

## Use cases
- Song demos
- Podcast intros
- Game score sketches
- Testing different vocal languages

## Pros
- 48 kHz stereo output.
- Up to ten minutes per track.
- The project reports vocals in 30 languages.
- MLX, PyTorch and C++ options.

## Cons
- Needs about 13 GB of disk.
- GPU configurations start at 8 GB of VRAM.
- Speed varies by hardware.
- Apache-2.0 covers code, weights have a separate community license.

## Repo health
- **Data as of 2026-12-28:** Stars: **8,462** · Forks: **458** · Open issues/PRs: **60** · Last commit: [2026-12-28](https://github.com/ACE-Music/ACE-Music-V1-Flash/commit/d97b8501184b23875ed4c2020cc124cb450aef24) · Latest release: [v0.4.3](https://github.com/ACE-Music/ACE-Music-V1-Flash/releases/tag/v0.4.3) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/ACE-Music/ACE-Music-V1-Flash)
- Assessment (2026-12-28): Active, still on 0.x releases.

## Best practices
- **Scenario:** Demo → **How to use:** Start with a short chorus.
- **Scenario:** Capacity → **How to use:** Measure time to first audio separately from total generation time.
- **Scenario:** Publication → **How to use:** Check the weight license and rights to the lyrics.

## Alternatives
- MusicGen — for short musical ideas
- Suno — for hosted song generation

## Verdict summary
- ✅ **Use:** If you want vocal demos on your own hardware.
- ❌ **Skip:** If you lack both disk space for local setup and an API key for online use.
