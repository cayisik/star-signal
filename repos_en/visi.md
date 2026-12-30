# visi — React avatar that shows agent state through facial expressions

**Repo:** https://github.com/joshkim456/visi · **Language:** TypeScript · **License:** MIT

## What does it do?
visi is an animated React avatar that shows what an AI agent is doing. It combines listening, thinking, speaking and working with feelings such as calm, curious or startled. When the agent suggests a button, the avatar can look at it. It is drawn with WebGL and your app reports events to it. It is not a chat model or voice assistant.

## Use cases
- Make it clear that a voice assistant is listening.
- Show that an agent is working during a long task.
- Draw attention to a form.
- Add reactions to your own character.

## Pros
- **Activity and feeling are separate:** the agent can think and look curious together.
- **You control it:** gaze, duration and expression strength are adjustable.
- **Custom characters** and a transparent background are supported.
- **It works with Next.js;** the license is MIT.

## Cons
- **Only React 18/19 is ready:** Vue and Svelte support waits as a PR.
- **It needs WebGL:** initial server HTML contains an empty canvas, not an avatar.
- **It does not know the state itself:** a wrong event gives the wrong expression.
- **Not accessible by itself:** also state "listening" in text or a screen reader message.
- **It can distract:** constant gaze and movement tire people, especially beside long text.

## Repo health
- **Data as of 2026-12-30:** Stars: **419** · Forks: **36** · Open issues/PRs: **3** · Last commit: [2026-12-23](https://github.com/joshkim456/visi/commit/54a88aab0e689da2245fb28ac2a215922de4ba91) · Latest release: [v0.3.0](https://github.com/joshkim456/visi/releases/tag/v0.3.0) (2026-12-23) · Last push: 2026-12-23 · Archived: no · [GitHub](https://github.com/joshkim456/visi)
- Assessment (2026-12-30): **young** — opened on December 12, 2026, with 0.3.0 released and last changed December 23. The documentation was reviewed; performance was not measured.

## Best practices
- **Scenario:** Voice assistant → **How to use:** Call `listen()` only when the microphone is open and show "Listening" beside it.
- **Scenario:** Error → **How to use:** On failure, give text explaining what to do, not only a sad face.
- **Scenario:** Motion → **How to use:** Hold still for users who choose reduced motion and stop drawing in hidden tabs.

## Alternatives
- **Rive** — If you will design characters and transitions in a visual tool.
- **Lottie** — If a fixed ready animation is enough.
- **Simple status text** — If you need the clearest, lightest and most accessible answer.

## Verdict summary
- ✅ **Use:** If you want to show a React agent's state with friendly expressions in addition to text.
- ❌ **Skip:** If you must support every UI framework, work without WebGL, or keep a serious corporate tone.
