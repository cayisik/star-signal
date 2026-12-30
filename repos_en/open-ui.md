# Open UI — A collection of mobile interaction recordings and design guides

**Repo:** https://github.com/21ar/open-ui · **Language:** Python · **License:** Unspecified

## What does it do?
Open UI collects over 2,400 interactions from more than 500 apps. Recordings show the motion and DESIGN.md files help you adapt the behavior to your components.

The motion index uses numbered entries. Guide generation handles links, thumbnails and image paths. Cite the entry number and time range alongside the app name when referring to a transition. Relevant files — [browse/motion.md](https://github.com/21ar/open-ui/blob/0893fb620189901d166da397217be5c59f8223b1/browse/motion.md) and [tools/guides.py](https://github.com/21ar/open-ui/blob/0893fb620189901d166da397217be5c59f8223b1/tools/guides.py).

**Repository layout.** Of 16950 files in the [inspected Git tree](https://github.com/21ar/open-ui/tree/0893fb620189901d166da397217be5c59f8223b1), 5 sit at the root. Leading directories by file count include `guides/` (9848), `library/` (5986) and `browse/` (1096). The most frequent extensions under `guides/` account for 9847 `.md` and 1 `.json` files. There is one GitHub Actions definition. See [.github/workflows/catalog.yml](https://github.com/21ar/open-ui/blob/0893fb620189901d166da397217be5c59f8223b1/.github/workflows/catalog.yml) for triggers and runner environments.

Start with a user action rather than an app name. Separate a swipe that reverses a selection from one that permanently removes an item. Similar motion can hide very different commitments. Capture the recovery path as well as the gesture in your notes.

Compare cancellation across apps. One may let a user reverse the finger movement while another offers a brief undo action after completion. Represent these as different states in the design notes.

## Use cases
- Compare swipe-based pickers.
- See which elements stay fixed as a sheet opens.
- Illustrate transitions in a design review.
- Give a coding agent a motion reference.

## Pros
- Videos capture intermediate states.
- Tags surface similar gestures across apps.
- The app index groups examples by product.
- Scripts can select examples from guides/index.json.

## Cons
- You still need to implement the component.
- Recordings cannot establish exact spring parameters.
- Touch examples may leave keyboard behavior unspecified.
- GitHub lists no license. Check permissions before republishing recordings.

## Repo health
- **Data as of 2026-12-28:** Stars: **5,839** · Forks: **593** · Open issues/PRs: **4** · Last commit: [2026-12-24](https://github.com/21ar/open-ui/commit/9cb21bdeb84792eefdb07a08a99145890113c048) · Latest release: none · Last push: 2026-12-24 · Archived: no · [GitHub](https://github.com/21ar/open-ui)
- Assessment (2026-12-27): active. Check gallery examples against project requirements.

**Development history.** The [15 commits examined on the default branch](https://github.com/21ar/open-ui/commits/0893fb620189901d166da397217be5c59f8223b1/) span 5 distinct dates from 2026-12-21 through 2026-12-28. Of these, 0 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-12-28 · 0893fb6](https://github.com/21ar/open-ui/commit/0893fb620189901d166da397217be5c59f8223b1) — 21 additions and 0 deletions across 1 file. Files touched — `LICENSE`.

- [2026-12-24 · 9cb21bd](https://github.com/21ar/open-ui/commit/9cb21bdeb84792eefdb07a08a99145890113c048) — 1 additions and 0 deletions across 1 file. Files touched — `README.md`.

- [2026-12-24 · 25e1edb](https://github.com/21ar/open-ui/commit/25e1edb2bea4f3b4d6a117408abb30efeb95b631) — 1 additions and 1 deletions across 1 file. Files touched — `README.md`.

## Best practices

**How to read the timeline**

Check the frame rate of the Open UI recording. A screen capture of a player running at a different speed may give a misleading transition duration. Consider eight seconds at 30 frames per second. That gives 240 frames. With zero-based numbering, the last frame is 239. Starting the next shot by repeating that frame can introduce a small pause. Keep timestamps alongside frame indices to expose offsets when comparing recordings with different frame rates.

Separate immediate feedback, the gesture that starts a transition and its commitment point. A card can track a finger long before dismissal. Mark inferred thresholds explicitly when the finger is invisible. In your prototype, end a slow and fast drag at the same distance to test velocity effects.

- **Scenario:** Picker → **How to use:** Compare when selection changes after release in two recordings.
- **Scenario:** Agent workflow → **How to use:** Have the agent read AI.md and link the two examples it used.
- **Scenario:** Accessibility → **How to use:** Verify that selection remains clear with reduced motion enabled.

**Worked example.** Mark the initial touch, loss of rounded card corners and final title position during a fullscreen transition. Watch whether dismissal reverses that path. Rebuild the relationships with your own content and dimensions. A recording alone cannot establish the touch threshold or exact spring constants.

**Scope.** We inspected [README.md](https://github.com/21ar/open-ui/blob/0893fb620189901d166da397217be5c59f8223b1/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives
Mobbin can show a broader journey, Open UI a transition and Storybook your implementation. Document where your interaction deliberately differs from the reference.

- **Mobbin** — for studying complete screen flows.
- **Storybook** — for documenting your working components.

## Verdict summary
- ✅ **Use:** If you want to compare real interactions before implementing one.
- ❌ **Skip:** If you need a drop-in component package.
