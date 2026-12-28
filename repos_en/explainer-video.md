# explainer-video — A coding agent skill for narrated explainer videos

**Repo:** https://github.com/doorlessai/explainer-video · **Language:** HTML · **License:** MIT

## What does it do?
A coding agent turns a script into Three.js and Canvas scenes. Chromium renders frames and FFmpeg combines them with audio in a 1080p MP4.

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

## Best practices
- **Scenario:** Chart → **How to use:** Render one scene and compare its axes with the source table.
- **Scenario:** Translation → **How to use:** Check the longest caption on a small screen.

## Alternatives
- **Manim** — for mathematical animation.
- **Remotion** — for authoring video components in React.

## Verdict summary
- ✅ **Use:** If you make short videos with frequently updated charts.
- ❌ **Skip:** If you want to edit entirely on a visual timeline.
