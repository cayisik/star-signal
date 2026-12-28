# visi — React avatar that shows agent state through facial expressions

**Repo:** https://github.com/joshkim456/visi · **Language:** TypeScript · **License:** MIT

## What does it do?
A WebGL character reflects activities such as listening or speaking. Your app can hold an expression for a few seconds or direct the gaze toward a suggested button.

## Use cases
- Listening cues in voice assistants
- Guidance to the next form field
- Uncertainty cues in chat
- Acknowledgement nods in tutorials

## Pros
- Eleven built-in feelings.
- One-off gestures can accompany ongoing activities.
- The transparent canvas blends into a page.
- Custom characters are supported.

## Cons
- Requires React 18 or 19.
- Depends on WebGL.
- Server rendering produces an empty canvas.
- The host must supply activity changes.

## Repo health
- **Data as of 2026-12-28:** Stars: **400** · Forks: **36** · Open issues/PRs: **3** · Last commit: [2026-12-23](https://github.com/joshkim456/visi/commit/54a88aab0e689da2245fb28ac2a215922de4ba91) · Latest release: [v0.3.0](https://github.com/joshkim456/visi/releases/tag/v0.3.0) (2026-12-23) · Last push: 2026-12-23 · Archived: no · [GitHub](https://github.com/joshkim456/visi)
- Assessment (2026-12-28): Active, still on 0.x releases.

## Best practices
- **Scenario:** React → **How to use:** Keep one createVisi store for the component lifetime.
- **Scenario:** Next.js → **How to use:** Mount the avatar in a sized client component.
- **Scenario:** Accessibility → **How to use:** Show listening status in text as well.

## Alternatives
- **Rive** — for designing custom character motion.
- **Lottie** — for fixed animation sequences.

## Verdict summary
- ✅ **Use:** When a React assistant needs expressive live feedback.
- ❌ **Skip:** If the avatar must appear in the initial HTML response.
