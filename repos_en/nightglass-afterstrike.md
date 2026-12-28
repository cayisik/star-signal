# nightglass-afterstrike — 11 timed attack effects for Three.js

**Repo:** https://github.com/kevintngo/nightglass-afterstrike · **Language:** JavaScript · **License:** MIT

## What does it do?
Afterstrike supplies character-independent effects with editable GLSL and synthesized audio. Games can connect events from 90 hit markers to their own rules.

## Use cases
- Play an effect around a target.
- Synchronize damage with impact.
- Pause and orbit a scene.
- Export stereo sounds as WAV files.

## Pros
- The viewer runs offline.
- Effects can be warmed up.
- Hit data exports to JSON.
- Tests cover timing and resource disposal.

## Cons
- Requires WebGL 2.
- Includes bright flashes and camera movement.
- II and III emit events in different coordinate spaces.
- The sample integration needs separate audio wiring.

## Repo health
- **Data as of 2026-12-28:** Stars: **178** · Forks: **29** · Open issues/PRs: **0** · Last commit: [2026-12-17](https://github.com/kevintngo/nightglass-afterstrike/commit/f79f9874764a84ff2ccf8a0191d762327a26aa7e) · Latest release: none · Last push: 2026-12-17 · Archived: no · [GitHub](https://github.com/kevintngo/nightglass-afterstrike)
- Assessment (2026-12-28): Recently updated. Pin a commit in the absence of a release.

## Best practices
- **Scenario:** Position → **How to use:** Read III’s onHit position in world coordinates.
- **Scenario:** Timing → **How to use:** Pass elapsed seconds to update each frame.
- **Scenario:** Scene change → **How to use:** Call dispose on the effect player.

## Alternatives
- **Three.js ShaderMaterial** — For custom shaders.
- **Godot GPUParticles3D** — For particle design inside Godot.

## Verdict summary
- ✅ **Use:** If you want to synchronize effects with gameplay in Three.js.
- ❌ **Skip:** If you need animated characters.
