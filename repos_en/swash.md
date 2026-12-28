# swash — a real-time WebGPU beach simulation in the browser

**Repo:** https://github.com/Zicore/swash · **Language:** TypeScript · **License:** MIT

## What does it do?
Swash uses three.js and WebGPU to simulate waves washing up a beach. Receding water leaves wet streaks in the sand. The simulation also drives live surf audio.

## Use cases
- Dig a channel and observe the flow.
- Study how sound follows an interactive scene.

## Pros
- You can dig and throw stones in the same scene.
- Controls cover touch and mouse input.

## Cons
- The browser needs WebGPU support.
- Local development requires Node.js 22 and Git LFS for assets.

## Repo health
- **Data as of 2026-12-28:** Stars: **238** · Forks: **43** · Open issues/PRs: **3** · Last commit: [2026-12-18](https://github.com/Zicore/swash/commit/339d120f44c268ef43c3d9b30b94b7cc63fcadc8) · Latest release: none · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/Zicore/swash)
- Assessment (2026-12-28): No GitHub release. Check hardware compatibility in the [live demo](https://zicore.github.io/swash/) first.

## Best practices
- **Scenario:** Observation → **How to use:** Press F to fly above the shoreline.
- **Scenario:** Experiment → **How to use:** Select the shovel with 2 and dig across the waterline.
- **Scenario:** Setup → **How to use:** Enable Git LFS before cloning.

## Alternatives
- **three.js Water** — for a simple water surface.
- **Blender Mantaflow** — for offline fluid animation.

## Verdict summary
- ✅ **Use:** If you want to study interactive surf and sand effects together.
- ❌ **Skip:** If your target devices lack WebGPU.
