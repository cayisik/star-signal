# Watershed — a 40-second landscape film built with Python and GLSL

**Repo:** https://github.com/Leonxlnx/watershed · **Language:** Python · **License:** Unspecified

## What does it do?
Eight shots take the viewer from a snowy river to islands at sunset. ModernGL renders each frame from a camera moving through 3D geometry. The film ships in 4K at 60 fps.

## Use cases
- Study how water catches light from different camera angles.
- Trace cuts against musical beats.

## Pros
- Camera paths, beat timing and shaders live in separate files.
- Completed segments can be reused from cache.

## Cons
- A full render takes hours and tens of gigabytes of workspace.
- No code license is specified. The music has separate Mixkit terms.

## Repo health
- **Data as of 2026-12-28:** Stars: **311** · Forks: **41** · Open issues/PRs: **1** · Last commit: [2026-12-12](https://github.com/Leonxlnx/watershed/commit/f1afc12a1aacd85200a0aad4ea0c6aa70ed668bb) · Latest release: [v1.0.0](https://github.com/Leonxlnx/watershed/releases/tag/v1.0.0) (2026-12-12) · Last push: 2026-12-12 · Archived: no · [GitHub](https://github.com/Leonxlnx/watershed)
- Assessment (2026-12-28): The film ships alongside production files. Clarify permissions before reuse.

## Best practices
- **Scenario:** Preview → **How to use:** Check selected frames with stills, then review the edit with pilot.
- **Scenario:** Camera changes → **How to use:** Use --live and a fresh cache directory to include shots.py edits in a full render.

## Alternatives
- **Blender** — visual camera editing.
- **Shadertoy** — testing a water effect in the browser.

## Verdict summary
- ✅ **Use:** You want to trace a finished film back to its code.
- ❌ **Skip:** You need a scene pack with clear commercial reuse terms.
