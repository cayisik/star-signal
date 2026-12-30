# visi — React avatar that shows agent state through facial expressions

**Repo:** https://github.com/joshkim456/visi · **Language:** TypeScript · **License:** MIT

## What does it do?
visi is an animated React avatar that shows what an AI agent is doing. It combines listening, thinking, speaking and working with feelings such as calm, curious or startled. When the agent suggests a button, the avatar can look at it. It is drawn with WebGL and your app reports events to it. It is not a chat model or voice assistant.

An avatar has two separate facts. Activity says what an agent does: idle, listening, thinking, speaking or working. Feeling decides its look; choose eleven names or set an in-between face with three numbers. "Thinking and curious" therefore need not look like "thinking and unsure".

Your app sends events it already knows. Work longer than 0.6 seconds gathers the figure into a ball, avoiding needless changes for short jobs. With `target`, eyes turn first, then head and shoulders move toward a suggested button.

## Use cases
- Make it clear that a voice assistant is listening.
- Show that an agent is working during a long task.
- Draw attention to a form.
- Add reactions to your own character.
- Show a short nod after a right answer in a learning app.
- Let a character nod slightly while someone speaks.
- Look toward a suggested time on a booking screen.

## Pros
- **Activity and feeling are separate:** the agent can think and look curious together.
- **You control it:** gaze, duration and expression strength are adjustable.
- **Custom characters** and a transparent background are supported.
- **It works with Next.js;** the license is MIT.
- **Temporary feelings end themselves:** after `hold` it returns to a resting face, without separate reset code after every happy event.
- **One number reduces drama:** lower `expressiveness` from 1 to 0 for smaller face and shoulder movement, suiting a lively game or calm work screen.
- **Repeated motion can settle:** `settleMotion` keeps an expression but reduces bouncing and eye darts during long reading.
- **An agent tool is ready:** a model can choose feelings through a tool while your app keeps the final rule.

## Cons
- **Only React 18/19 is ready:** Vue and Svelte support waits as a PR.
- **It needs WebGL:** initial server HTML contains an empty canvas, not an avatar.
- **It does not know the state itself:** a wrong event gives the wrong expression.
- **Not accessible by itself:** also state "listening" in text or a screen reader message.
- **It can distract:** constant gaze and movement tire people, especially beside long text.
- **Negative faces can mislead:** looking angry or disdainful after an error may make a user feel blamed. Do not expose the full list to an agent.
- **Slow networks show a gap:** drawing starts after browser code loads. The page can jump unless space is reserved.
- **You must match speech:** speaking gives a rhythm, but gaze and motion may continue at the wrong time if not tied to real audio.
- **It changes product tone:** a cute face does not build trust everywhere; plain text may suit payment faults or health results better.

## Repo health
- **Data as of 2026-12-30:** Stars: **419** · Forks: **36** · Open issues/PRs: **3** · Last commit: [2026-12-23](https://github.com/joshkim456/visi/commit/54a88aab0e689da2245fb28ac2a215922de4ba91) · Latest release: [v0.3.0](https://github.com/joshkim456/visi/releases/tag/v0.3.0) (2026-12-23) · Last push: 2026-12-23 · Archived: no · [GitHub](https://github.com/joshkim456/visi)
- Assessment (2026-12-30): **young** — opened on December 12, 2026, with 0.3.0 released and last changed December 23. The documentation was reviewed; performance was not measured.

## Best practices
- **Scenario:** Voice assistant → **How to use:** Call `listen()` only when the microphone is open and show "Listening" beside it.
- **Scenario:** Error → **How to use:** On failure, give text explaining what to do, not only a sad face.
- **Scenario:** Motion → **How to use:** Hold still for users who choose reduced motion and stop drawing in hidden tabs.
- **Scenario:** Mapping events → **How to use:** Make a small table for five activities. Write which real event starts and ends each and what appears after an error.
- **Scenario:** Reserving space → **How to use:** Give the canvas fixed width and height. Show a simple icon and status text there if JavaScript or WebGL fails.
- **Scenario:** Gaze → **How to use:** Look at a suggestion for two or three seconds, then release it. Stop at once if the user starts typing elsewhere.
- **Scenario:** Limiting feelings → **How to use:** Start an agent with calm, warm, curious and unsure. Do not tie angry or disdainful to an error message.
- **Scenario:** Performance → **How to use:** Use one live avatar per page. Turn older chat avatars into still images and measure heat on a weak phone.
- **Scenario:** User test → **How to use:** Show five people "listening" and "thinking" without text. If they cannot tell them apart, keep a clear label instead of adding motion.

## Alternatives
- **Rive** — If you will design characters and transitions in a visual tool.
- **Lottie** — If a fixed ready animation is enough.
- **Simple status text** — If you need the clearest, lightest and most accessible answer.
- **Ready Player Me** — If you need a human-like 3D character instead of an abstract face.
- **winkfold** — If you need stable avatars for users rather than agent status.

## Verdict summary
- ✅ **Use:** If you want to show a React agent's state with friendly expressions in addition to text.
- ❌ **Skip:** If you must support every UI framework, work without WebGL, or keep a serious corporate tone.
