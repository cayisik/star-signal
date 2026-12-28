# Freedive — an Android assistant that follows voice or text instructions inside apps

**Repo:** https://github.com/LarryWg/freedive · **Language:** Kotlin · **License:** MIT

## What does it do?
Freedive’s assistant Pip reads on-screen controls and acts across apps. In the beta you can follow its steps, cancel pending actions or take over.

## Use cases
- Open the stopwatch in Clock.
- Ask what a home screen widget displays.
- Open Files on a second display on a compatible phone.

## Pros
- Choose a model without creating a Freedive account.
- Basic chat works without Accessibility access.
- Screenshot sharing is a separate choice on Android 14 and later.

## Cons
- Agent mode shares visible text and controls with the selected model.
- The model provider may charge for requests.
- Pop-ups can disrupt navigation. The beta sometimes reports success too early.
- Background tasks require an unlocked Android 16+ phone and a compatible display.

## Repo health
- **Data as of 2026-12-28:** Stars: **372** · Forks: **54** · Open issues/PRs: **56** · Last commit: [2026-12-28](https://github.com/LarryWg/freedive/commit/231a5fb9155ac2b49ae3afd0502310d77be811e8) · Latest release: [v0.6.2](https://github.com/LarryWg/freedive/releases/tag/v0.6.2) (2026-12-19) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/LarryWg/freedive)
- Assessment (2026-12-27): active. [v0.7.0-beta.1](https://github.com/LarryWg/freedive/releases/tag/v0.7.0-beta.1) shipped on December 22.

## Best practices
- **Scenario:** First trial → **How to use:** Test the model in chat before trying a simple Clock task.
- **Scenario:** Privacy → **How to use:** Dismiss sensitive notifications before enabling agent mode.
- **Scenario:** Cancellation → **How to use:** Tap the red square and inspect the app. Android may finish an action it already accepted.

## Alternatives
- **Voice Access** — For selecting on-screen buttons directly by voice.
- **Tasker** — For repeatable tasks with fixed triggers.

## Verdict summary
- ✅ **Use:** If you want to choose your model and supervise Android app actions.
- ❌ **Skip:** If operations must complete reliably without supervision.
