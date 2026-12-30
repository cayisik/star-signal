# html-canvas — a local board for comparing and annotating interactive HTML prototypes

**Repo:** https://github.com/tt-a1i/html-canvas · **Language:** JavaScript · **License:** MIT

## What does it do?
html-canvas shows working HTML prototypes side by side on one board. Each file in a folder is a version; open it, try it, adopt or reject it, or pin a comment to a point. Your coding agent reads the decisions from a file and prepares the next version. You can also send one HTML file for review.

## Use cases
- Compare three search box or menu drafts.
- Collect precise interface comments from a team.
- Choose a shortcut from one draft and a color from another.
- Develop a prototype version by version with an agent.

## Pros
- **Real interaction:** inspect working buttons and scrolling rather than a screenshot.
- **Source is preserved:** decisions are separate and original HTML does not change.
- **A no-install example:** the downloaded demo opens offline.
- **No dependencies** and the MIT license.

## Cons
- **The interface is Simplified Chinese;** there is no English or Turkish interface.
- **The filename is the identity:** comments and decisions do not follow a rename.
- **Pages needing sign-in may break:** outside files and same-origin storage are limited.
- **Exports contain all source:** you could share private code or comments by accident.
- **Prototype scripts may reach the internet;** open only trusted HTML. Node.js 22+ is required.

## Repo health
- **Data as of 2026-12-30:** Stars: **347** · Forks: **21** · Open issues/PRs: **1** · Last commit: [2026-12-19](https://github.com/tt-a1i/html-canvas/commit/d14f248589580dd6d87e6412ae0ddb936e10ee05) · Latest release: none · Last push: 2026-12-19 · Archived: no · [GitHub](https://github.com/tt-a1i/html-canvas)
- Assessment (2026-12-30): **quiet** — opened on December 19, 2026 and last changed the same day. The documentation was reviewed; the board was not run.

## Best practices
- **Scenario:** Review → **How to use:** Name files firmly as A, B and C, and ask the agent to change one layout decision in each.
- **Scenario:** Comment → **How to use:** Instead of "fix this", state in one note what to keep and what to change.
- **Scenario:** Sharing → **How to use:** Search the export for API keys and private text before sending.

## Alternatives
- **tastelab** — If you want an English interface and guided choices with an agent.
- **Storybook** — If you will inspect states of existing components.
- **Figma** — If you want shared visual design before code.

## Verdict summary
- ✅ **Use:** If you want to compare several working HTML options locally and give an agent clear comments.
- ❌ **Skip:** If a Chinese interface is a problem, a real app session is needed, or you want live joint editing.
