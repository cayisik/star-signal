# tastelab — browser-based UI sketch comparisons with a coding agent

**Repo:** https://github.com/PostHog/tastelab · **Language:** Rust · **License:** MIT (Cargo.toml)

## What does it do?
tastelab lets you choose interface sketches from a coding agent in the browser before code is written. You can see two layouts side by side, change text in place and leave comments or drawings on a sketch. When you press "Build this", your choice goes to the agent. It is a local MCP server published by PostHog and works with Claude Code, Codex, Cursor, OpenCode and Pi.

Instead of coding a screen first, an agent may ask whether information or open space matters more. Drafts then appear side by side in the browser. Change text yourself and add drawings. "Build this" begins work in the real project; a draft is not a finished app.

One long discussion becomes several choices. If you dislike a draft, "pivot" can ask for a different direction, while small repairs continue in the same session.

This is most useful when an agent would choose a design alone from a three-line request. The decision becomes visible: purpose and density first, then layout and wording, and code last.

## Use cases
- Compare two layouts for a new settings page.
- Edit empty-state and button text in place.
- Choose between menu opening animations.
- Sketch the rough layout in your mind for the agent.
- Decide question order and information amount in a new sign-up page.
- Compare an agent menu with your rough drawing.
- Choose which part of a busy settings page to hide.

## Pros
- **Cheap to change your mind:** you drop a wrong direction before app code exists.
- **Clear feedback:** choices, comments and text changes reach the agent in one session.
- **It runs locally:** the server is open only to your own computer by default.
- **Verified installation:** the download's SHA-256 is checked.
- **Choices contain more than two buttons:** accept, maybe or reject beside comments and text edits, so an agent need not guess why you disagree.
- **Session steps remain:** return through a strip to remember why an earlier draft was rejected.
- **Several agents work:** use the same server with MCP in Claude Code, Codex, Cursor and Pi rather than one model.
- **Ports adjust:** if 4179 is busy it finds the next one without manual setup on first use.

## Cons
- **It is not the real app:** a sketch may differ from your project's fonts, data and components.
- **It needs a person throughout:** the agent cannot continue until you choose.
- **Text editing needs markers:** in-place changes fail if the agent does not label fields correctly.
- **There is no separate license file:** MIT is stated in Cargo.toml, so clarify it for company use.
- **It checks for updates daily;** set `TASTELAB_NO_UPDATE_CHECK=1` to stop that.
- **A draft may hide real data:** a layout that fits short English boxes can fail with long names and errors in another language. Choose sample data early.
- **Missing labels limit editing:** if an agent does not mark editable text, clicking it will not help; issue #6 also asks for clearer positions.
- **It is not a visual fit test:** two neat boxes do not prove keyboard, small screens or real data work.
- **Many rounds cause decision fatigue:** asking for a draft for every button makes results hard to remember. Move to building after two or three meaningful choices.

## Repo health
- **Data as of 2026-12-30:** Stars: **834** · Forks: **23** · Open issues/PRs: **3** · Last commit: [2026-12-22](https://github.com/PostHog/tastelab/commit/5a83a91710c380f80beda410a48583f079bc51c1) · Latest release: [v0.2.1](https://github.com/PostHog/tastelab/releases/tag/v0.2.1) (2026-12-21) · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/PostHog/tastelab)
- Assessment (2026-12-30): **active, early release** — opened on December 9, 2026, at 0.2.1, last changed December 22. The documentation was reviewed; no session was run.

## Best practices
- **Scenario:** New screen → **How to use:** Tell the agent to ask two short questions before coding and give two sketches that differ only in layout.
- **Scenario:** Long text → **How to use:** Try the longest button label on a narrow screen before approving the sketch.
- **Scenario:** Handoff → **How to use:** Compare the chosen sketch with the real page at the same width and ask separately for keyboard and error states.
- **Scenario:** First choice → **How to use:** Ask for reference and information questions before drafts. Three product directions at once make an unclear decision harder to see.
- **Scenario:** Different drafts → **How to use:** Ask for a different main flow, not only another color, so you can explain what a choice improves.
- **Scenario:** Real content → **How to use:** Include the longest label, empty state and error text in the draft. Text overflow later may remove the original reason for choosing it.
- **Scenario:** Before building → **How to use:** Have the agent list files or parts to change before pressing "Build this". Choosing a draft does not permit rewriting the project.
- **Scenario:** Final check → **How to use:** View the real page at the same width. Test keyboard focus, loading and an error before accepting it.
- **Scenario:** Sharing a choice → **How to use:** Write the approved draft, rejected option and reason in team notes, so someone seeing only a picture a week later understands the decision.
- **Scenario:** Updating → **How to use:** Do not expect a new feature before restarting an agent. After replacing the binary, confirm its MCP client connects to the new version.

## Alternatives
- **html-canvas** — If you want to mark up HTML drafts more freely.
- **Figma** — If a team needs detailed design in a shared file.
- **Storybook** — If you will inspect every state of real components.
- **Penpot** — If a team wants to edit an open source design file by hand.
- **Excalidraw** — If rough boxes and paths are enough without a coding agent.

## Verdict summary
- ✅ **Use:** If you want an agent to show concrete interface options before it codes.
- ❌ **Skip:** If the design is finished, you need automated visual tests, or the job runs without anyone to approve.
