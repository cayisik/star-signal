# tastelab — browser-based UI sketch comparisons with a coding agent

**Repo:** https://github.com/PostHog/tastelab · **Language:** Rust · **License:** MIT (Cargo.toml)

## What does it do?
A local MCP server displays UI options from your agent in a browser. You can edit wording and pin comments to a sketch. Build this sends the choice back to the agent for implementation.

## Use cases
- Compare two pricing layouts.
- Edit an empty-list message.
- Choose a menu transition speed.
- Sketch a missing field on a form.

## Pros
- Displays two sketches side by side.
- Comments stay pinned to the relevant area.
- Reports changes to editable text back to the agent.
- Supports several clients including Codex and Claude Code.

## Cons
- An MCP client needs configuration.
- Decisions require human input.
- Inline editing requires marked text slots.
- Self-contained HTML sketches can drift from production styles.

## Repo health
- **Data as of 2026-12-28:** Stars: **812** · Forks: **23** · Open issues/PRs: **3** · Last commit: [2026-12-22](https://github.com/PostHog/tastelab/commit/5a83a91710c380f80beda410a48583f079bc51c1) · Latest release: [v0.2.1](https://github.com/PostHog/tastelab/releases/tag/v0.2.1) (2026-12-21) · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/PostHog/tastelab)
- Assessment (2026-12-28): Active. Cargo.toml declares MIT.

## Best practices
- **Scenario:** Layout → **How to use:** Keep the copy fixed and vary only the column count.
- **Scenario:** Localization → **How to use:** Try the longest Turkish button label in a narrow sketch.
- **Scenario:** Handoff → **How to use:** Compare the chosen sketch with the actual page at the same width.

## Alternatives
- **Figma** — For detailed collaborative prototypes.
- **Storybook** — For inspecting actual component states.

## Verdict summary
- ✅ **Use:** If you want to choose a visual direction before the agent codes.
- ❌ **Skip:** If you need automated visual regression tests on the running app.
