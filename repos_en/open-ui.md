# Open UI — A collection of mobile interaction recordings and design guides

**Repo:** https://github.com/21ar/open-ui · **Language:** Python · **License:** Unspecified

## What does it do?
Open UI collects over 2,400 interactions from more than 500 apps. Recordings show the motion and DESIGN.md files help you adapt the behavior to your components.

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

## Best practices
- **Scenario:** Picker → **How to use:** Compare when selection changes after release in two recordings.
- **Scenario:** Agent workflow → **How to use:** Have the agent read AI.md and link the two examples it used.
- **Scenario:** Accessibility → **How to use:** Verify that selection remains clear with reduced motion enabled.

## Alternatives
- **Mobbin** — for studying complete screen flows.
- **Storybook** — for documenting your working components.

## Verdict summary
- ✅ **Use:** If you want to compare real interactions before implementing one.
- ❌ **Skip:** If you need a drop-in component package.
