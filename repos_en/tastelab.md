# tastelab — browser-based UI sketch comparisons with a coding agent

**Repo:** https://github.com/PostHog/tastelab · **Language:** Rust · **License:** MIT (Cargo.toml)

## What does it do?
tastelab lets you choose interface sketches from a coding agent in the browser before code is written. You can see two layouts side by side, change text in place and leave comments or drawings on a sketch. When you press "Build this", your choice goes to the agent. It is a local MCP server published by PostHog and works with Claude Code, Codex, Cursor, OpenCode and Pi.

## Use cases
- Compare two layouts for a new settings page.
- Edit empty-state and button text in place.
- Choose between menu opening animations.
- Sketch the rough layout in your mind for the agent.

## Pros
- **Cheap to change your mind:** you drop a wrong direction before app code exists.
- **Clear feedback:** choices, comments and text changes reach the agent in one session.
- **It runs locally:** the server is open only to your own computer by default.
- **Verified installation:** the download's SHA-256 is checked.

## Cons
- **It is not the real app:** a sketch may differ from your project's fonts, data and components.
- **It needs a person throughout:** the agent cannot continue until you choose.
- **Text editing needs markers:** in-place changes fail if the agent does not label fields correctly.
- **There is no separate license file:** MIT is stated in Cargo.toml, so clarify it for company use.
- **It checks for updates daily;** set `TASTELAB_NO_UPDATE_CHECK=1` to stop that.

## Repo health
- **Data as of 2026-12-30:** Stars: **834** · Forks: **23** · Open issues/PRs: **3** · Last commit: [2026-12-22](https://github.com/PostHog/tastelab/commit/5a83a91710c380f80beda410a48583f079bc51c1) · Latest release: [v0.2.1](https://github.com/PostHog/tastelab/releases/tag/v0.2.1) (2026-12-21) · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/PostHog/tastelab)
- Assessment (2026-12-30): **active, early release** — opened on December 9, 2026, at 0.2.1, last changed December 22. The documentation was reviewed; no session was run.

## Best practices
- **Scenario:** New screen → **How to use:** Tell the agent to ask two short questions before coding and give two sketches that differ only in layout.
- **Scenario:** Long text → **How to use:** Try the longest button label on a narrow screen before approving the sketch.
- **Scenario:** Handoff → **How to use:** Compare the chosen sketch with the real page at the same width and ask separately for keyboard and error states.

## Alternatives
- **html-canvas** — If you want to mark up HTML drafts more freely.
- **Figma** — If a team needs detailed design in a shared file.
- **Storybook** — If you will inspect every state of real components.

## Verdict summary
- ✅ **Use:** If you want an agent to show concrete interface options before it codes.
- ❌ **Skip:** If the design is finished, you need automated visual tests, or the job runs without anyone to approve.
