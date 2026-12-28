# html-canvas — a local board for comparing and annotating interactive HTML prototypes

**Repo:** https://github.com/tt-a1i/html-canvas · **Language:** JavaScript · **License:** MIT

## What does it do?
Each HTML file becomes a frame on a board. Double-click to try an interaction, then pin a comment where the change belongs.

## Use cases
- Compare search shortcuts.
- Pass selected details from several variants to a coding agent.

## Pros
- The offline sample needs no installation.
- You can copy decisions and comments without source code.

## Cons
- The viewer uses Simplified Chinese. The CLI needs Node.js 22 or later.
- Renaming a file breaks its association with previous decisions.

## Repo health
- **Data as of 2026-12-28:** Stars: **309** · Forks: **20** · Open issues/PRs: **1** · Last commit: [2026-12-19](https://github.com/tt-a1i/html-canvas/commit/d14f248589580dd6d87e6412ae0ddb936e10ee05) · Latest release: none · Last push: 2026-12-19 · Archived: no · [GitHub](https://github.com/tt-a1i/html-canvas)
- Assessment (2026-12-28): No GitHub release yet. Record the commit for repeatable reviews.

## Best practices
- **Scenario:** Layout → **How to use:** Freeze filenames before review.
- **Scenario:** Feedback → **How to use:** Pin the selected row and specify the color to keep.
- **Scenario:** Handoff → **How to use:** Ask offline reviewers to return their edited HTML copy.

## Alternatives
- **Storybook** — document component states.
- **Figma** — collaborate on design mockups.

## Verdict summary
- ✅ **Use:** If you want to select interactions from working HTML variants.
- ❌ **Skip:** If you expect automatic implementation of the selected changes.
