# Freedive — an Android assistant that follows voice or text instructions inside apps

**Repo:** https://github.com/LarryWg/freedive · **Language:** Kotlin · **License:** MIT

## What does it do?
Freedive’s assistant Pip reads on-screen controls and acts across apps. In the beta you can follow its steps, cancel pending actions or take over.

The evaluation guide separates phone preparation from model serving. Tasks live in a JSON file. Hold the task fixed while changing devices to study layout, then hold the device fixed while changing servers to study model choice. Relevant files — [docs/evaluation.md](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/docs/evaluation.md) and [eval/tasks.json](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/eval/tasks.json).

**Repository layout.** Of 699 files in the [inspected Git tree](https://github.com/LarryWg/freedive/tree/231a5fb9155ac2b49ae3afd0502310d77be811e8), 13 sit at the root. Leading directories by file count include `src/` (533), `website/` (90) and `docs/` (29). The most frequent extensions under `src/` account for 336 `.kt`, 163 `.xml` and 14 `.webp` files. 31 source files match test naming patterns, including [test_smoke.py](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/test_smoke.py) and [eval/test_run.py](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/eval/test_run.py). This counts files, not test cases or coverage. There are 2 GitHub Actions definitions. See [.github/workflows/pages.yml](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/.github/workflows/pages.yml) and [.github/workflows/android.yml](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/.github/workflows/android.yml) for triggers and runner environments.

The Android 12 and newer beta has a separate download from stable. Include the chosen channel and phone model when documenting a screen behavior.

Try Stop just before navigation completes. Check for subsequent actions on the destination screen.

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

**Development history.** The [30 commits examined on the default branch](https://github.com/LarryWg/freedive/commits/231a5fb9155ac2b49ae3afd0502310d77be811e8/) span 4 distinct dates from 2026-12-19 through 2026-12-28. Of these, 1 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-28 · 231a5fb](https://github.com/LarryWg/freedive/commit/231a5fb9155ac2b49ae3afd0502310d77be811e8) — 12 additions and 5 deletions across 1 file. Files touched — `src/androidTestControl/kotlin/dev/freedive/ChatJourneyTest.kt`.

- [2026-12-28 · 70e8cef](https://github.com/LarryWg/freedive/commit/70e8cef990da35a25ba79a7e5970bcccceedbfb2) — 29 additions and 20 deletions across 1 file. Files touched — `src/androidTestControl/kotlin/dev/freedive/LiveConversationTest.kt`.

- [2026-12-28 · 860b1e2](https://github.com/LarryWg/freedive/commit/860b1e23ab764ef5d5f994ad9f3cf63718b9b965) — 19 additions and 3 deletions across 3 files. The largest line changes were in `src/androidTestControl/kotlin/dev/freedive/ModelReviewTest.kt` and `src/androidTestControl/kotlin/dev/freedive/AgentSessionTest.kt`.

## Best practices

**What happens when the screen changes?**

For Freedive, record the page Android redraws following a back gesture. Record observation, decision and action times independently. A list may begin with empty rows and gain a new first row after loading. The correct selection in the original image can be wrong in the final view. Define success by the expected content after the action rather than the initial row number.

Locate Stop one-handed. Test access with a keyboard, notification and rotation. Distinguish a recorded demonstration from live planning on your device. Reproducing fixed taps does not establish adaptation to another screen size. Record language, density and text zoom.

- **Scenario:** First trial → **How to use:** Test the model in chat before trying a simple Clock task.
- **Scenario:** Privacy → **How to use:** Dismiss sensitive notifications before enabling agent mode.
- **Scenario:** Cancellation → **How to use:** Tap the red square and inspect the app. Android may finish an action it already accepted.

**Worked example.** Open an empty Android note and request a short title. If the keyboard shifts the save button, the next action must account for the new layout. Rotate the phone and repeat. Duplicate titles suggest an action may have been repeated across redraws. Reopen the application to count persisted notes.

**Scope.** We inspected [README.md](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [.github/CONTRIBUTING.md](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/.github/CONTRIBUTING.md), [.github/SECURITY.md](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/.github/SECURITY.md) and [docs/ROADMAP.md](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/docs/ROADMAP.md).

## Alternatives
Tasker suits scheduled work and Voice Access direct control. Evaluate Freedive by varying the starting page and counting extra instructions needed to reach one goal.

- **Voice Access** — For selecting on-screen buttons directly by voice.
- **Tasker** — For repeatable tasks with fixed triggers.

## Verdict summary
- ✅ **Use:** If you want to choose your model and supervise Android app actions.
- ❌ **Skip:** If operations must complete reliably without supervision.
