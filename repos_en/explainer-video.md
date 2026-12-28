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
- Last commit: [2026-12-26](https://github.com/doorlessai/explainer-video/commit/59c67820c7d50dedc981f2fb9fe688d1c129d707) · Stars: **7074** · Forks: 1112 · Open issues/PRs: 0 · Latest release: No GitHub release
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
