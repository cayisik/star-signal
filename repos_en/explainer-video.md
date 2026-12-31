# explainer-video — A coding agent skill for narrated explainer videos

**Repo:** https://github.com/doorlessai/explainer-video · **Language:** HTML · **License:** MIT

## What does it do?
A coding agent turns a script into Three.js and Canvas scenes. Chromium renders frames and FFmpeg combines them with audio in a 1080p MP4.

Read the architecture's time contract alongside the style index. A style changes framing. The time contract determines where objects belong at each instant, which matters when rendering the same motion at different speeds. Relevant files — [docs/ARCHITECTURE.md](https://github.com/doorlessai/explainer-video/blob/be559f988bb6f46134d199ba865d2df65f42a708/docs/ARCHITECTURE.md) and [styles/INDEX.md](https://github.com/doorlessai/explainer-video/blob/be559f988bb6f46134d199ba865d2df65f42a708/styles/INDEX.md).

**Setup.** See [package.json](https://github.com/doorlessai/explainer-video/blob/be559f988bb6f46134d199ba865d2df65f42a708/package.json) for the declared environment. The dependency list includes `playwright-core` and `three`. Package scripts include `build:catalog`, `build:gallery`, `build:readmes` and `build:cards`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 1285 files in the [inspected Git tree](https://github.com/doorlessai/explainer-video/tree/be559f988bb6f46134d199ba865d2df65f42a708), 9 sit at the root. Leading directories by file count include `docs/` (822), `styles/` (401) and `core/` (39). The most frequent extensions under `docs/` account for 283 `.jpg`, 175 `.js` and 170 `.webp` files. 3 source files match test naming patterns, including [core/tests/run-all-tests.mjs](https://github.com/doorlessai/explainer-video/blob/be559f988bb6f46134d199ba865d2df65f42a708/core/tests/run-all-tests.mjs) and [core/tests/repo-ingest.test.mjs](https://github.com/doorlessai/explainer-video/blob/be559f988bb6f46134d199ba865d2df65f42a708/core/tests/repo-ingest.test.mjs). This counts files, not test cases or coverage.

Before selecting from 133 styles across eight collections, define what one shot has to achieve. Start in two dimensions for precise axis readings. Rotate the camera to reveal a connector on the back of a product. Combining both can make numbers difficult to read during camera movement.

Mark the first readable frame of the value label. Showing a final number while the bar is still rising can mislead viewers. Align the spoken figure with the first stable frame.

## Use cases
- Show a rotating product model.
- Explain a chart step by step.
- Produce a captioned lesson.

## Pros
- Choose from 133 starter templates.
- Edit labels directly in scene code.
- Local rendering requires no paid video API.

## Cons
- Coding agent fees may still apply.
- Voice synthesis with edge-tts needs a network connection.
- Overlap checks cannot validate chart values.

## Repo health
- **Data as of 2026-12-28:** Stars: **7,328** · Forks: **1,161** · Open issues/PRs: **4** · Last commit: [2026-12-28](https://github.com/doorlessai/explainer-video/commit/342e7a0d4ec2924d45d6bac742a09133706b5198) · Latest release: none · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/doorlessai/explainer-video)
- Assessment (2026-12-28): Active. Recent changes focus on the gallery and guides.

**Development history.** The [30 commits examined on the default branch](https://github.com/doorlessai/explainer-video/commits/be559f988bb6f46134d199ba865d2df65f42a708/) span 10 distinct dates from 2026-12-16 through 2026-12-29. Of these, 6 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-28 · 723786a](https://github.com/doorlessai/explainer-video/commit/723786a1da18b45e5690606d36c538f0a14d1106) — 35 additions and 6 deletions across 2 files. Files touched — `core/repo-ingest.mjs` and `core/tests/repo-ingest.test.mjs`.

- [2026-12-28 · 0201de4](https://github.com/doorlessai/explainer-video/commit/0201de426fe35a2cdfd09973200e7d704462eb13) — 47 additions and 17 deletions across 7 files. The largest line changes were in `core/tests/repo-ingest.test.mjs` and `core/repo-ingest.mjs`.

- [2026-12-28 · c90785a](https://github.com/doorlessai/explainer-video/commit/c90785a60f8e54cf42e13e2220d911a27937d0de) — 37 additions and 21 deletions across 5 files. The largest line changes were in `core/tests/repo-ingest.test.mjs` and `core/runtime/repo-payload.js`.

## Best practices

**How to read the timeline**

In a lesson, the onscreen number, speech and caption should refer to the same event at the same moment. Consider eight seconds at 30 frames per second. That gives 240 frames. With zero-based numbering, the last frame is 239. Starting the next shot by repeating that frame can introduce a small pause. Keep timestamps alongside frame indices to expose offsets when comparing recordings with different frame rates.

Changing captions does not move the narration. Identify the visual cue for a longer translated sentence and adjust preceding pauses while preserving the cue. A chart left onscreen after the topic changes can imply the wrong dataset. Place cuts near natural pauses.

- **Scenario:** Chart → **How to use:** Render one scene and compare its axes with the source table.
- **Scenario:** Translation → **How to use:** Check the longest caption on a small screen.

**Worked example.** Take a sales bar rising from 80 to 100. The increase is 20 units or 25 percent. A voice saying 20 percent makes the film wrong even if every label fits. Put the source value, spoken line and final bar height on one storyboard row. Watch without sound to read the direction, then listen without looking. This separates a data error from a timing error.

**Scope.** We inspected [README.md](https://github.com/doorlessai/explainer-video/blob/be559f988bb6f46134d199ba865d2df65f42a708/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [docs/CHANGELOG.md](https://github.com/doorlessai/explainer-video/blob/be559f988bb6f46134d199ba865d2df65f42a708/docs/CHANGELOG.md) and [docs/CONTRIBUTING.md](https://github.com/doorlessai/explainer-video/blob/be559f988bb6f46134d199ba865d2df65f42a708/docs/CONTRIBUTING.md).

## Alternatives

- **[cinecode](https://star-signal.winternai.workers.dev/en/repos/cinecode/)** — Choose this to build a film scene by scene and edit the code that draws each frame.
- **[explainroo](https://star-signal.winternai.workers.dev/en/repos/explainroo/)** — Coding agent workflow for generating narrated explainer videos and product demos using local tools.
- **[stickman-video-director](https://star-signal.winternai.workers.dev/en/repos/stickman-video-director/)** — an Agent Skill that lets an AI agent produce stickman explainer videos from a single prompt.
- **[true-story-video](https://star-signal.winternai.workers.dev/en/repos/true-story-video/)** — An agent skill for editing short documentaries from primary sources.

## Verdict summary
- ✅ **Use:** If you make short videos with frequently updated charts.
- ❌ **Skip:** If you want to edit entirely on a visual timeline.
