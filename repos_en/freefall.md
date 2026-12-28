# freefall — A voice agent that acts on your desktop using screen context

**Repo:** https://github.com/walidboulanouar/freefall · **Language:** Python · **License:** MIT

## What does it do?
Freefall watches screen changes and translates requests into clicks, typing or scrolling. Hold Control and Space to speak in the Mac app.

## Use cases
- Scroll through a document by voice.
- Switch browser tabs.
- Draft text in a form.
- Identify where an action slows down.

## Pros
- Simple commands bypass model inference.
- Local Whisper can process audio on the Mac.
- Private mode restricts capture to one app.
- Pressing Esc twice stops actions.

## Cons
- A hosted model may receive screen contents.
- Local transcription alone does not keep planning local.
- A focus change can redirect typing to the wrong field.
- Live mode can drop audio on a slow connection.

## Repo health
- **Data as of 2026-12-28:** Stars: **45,975** · Forks: **7,531** · Open issues/PRs: **2,562** · Last commit: [2026-12-27](https://github.com/walidboulanouar/freefall/commit/9c899c04a16f013cac4e5ec325580dcf4c4253e4) · Latest release: [v0.3.2](https://github.com/walidboulanouar/freefall/releases/tag/v0.3.2) (2026-12-26) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/walidboulanouar/freefall)
- Assessment (2026-12-28): active. Focus problems have been reported.

## Best practices
- **Scenario:** First trial → **How to use:** Check proposed targets in Dry-run mode.
- **Scenario:** Email → **How to use:** Open a blank draft and verify the recipient before approving a send.
- **Scenario:** Latency → **How to use:** Compare inference and app response times with freefall replay.

## Alternatives
- **macOS Voice Control** — for fixed navigation commands.
- **Keyboard Maestro** — for repeatable Mac macros.

## Verdict summary
- ✅ **Use:** If you can supervise voice-driven tasks that depend on screen context.
- ❌ **Skip:** If every run requires the same exact sequence without errors.
