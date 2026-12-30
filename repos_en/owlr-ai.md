# owlr — an editor extension that maps coding agent activity

**Repo:** https://github.com/JJordan0C/owlr-ai · **Language:** Rust · **License:** MIT

## What does it do?
owlr is an extension that shows live what a coding agent does in your editor. When Claude Code, Codex or Gemini reads a file, the relevant line opens, and edits play back with a cursor carrying the agent's name. It also draws components, pages, API routes and database relations on a map. After each prompt you can review what changed in the architecture.

owlr answers three questions: which file is an agent in, which parts connect, and what did the last request change? Live follow opens files automatically. Read and changed map cards take an agent's color. In review, added links are green, changed ones yellow and removed ones red.

The first AI scan may send code structure and document pieces to confirm technologies. Later scans stay local. Do not say "everything is local" for a private project without seeing this difference.

## Use cases
- Watch which files an agent reads.
- See which screen a new API connects to.
- Check tables and routes added after each prompt.
- Show project structure to a new team member.
- Run agent commands in a visible terminal.
- Notice early when an agent reads the wrong file.
- Find which old client call a new API affects.
- Show a student links between interface, server and database.

## Pros
- **Live and afterwards:** watch an edit, pause it or skip to the result.
- **The map is local:** after an optional first AI scan, differences are calculated on your computer.
- **An architecture summary:** changes such as "+1 table, +3 routes" are quicker to grasp than a file diff.
- **Broad editor support:** VS Code, Cursor, Antigravity and Open VSX editors.
- **MIT licensed;** the local connection is authenticated with HMAC.
- **Commands stay visible:** `owlr run` moves an agent's terminal work into another tab and returns its exit code, reducing guesses about background work.
- **Agents have separate colors:** distinguish files touched by Claude and Codex when both work together.
- **It scans many structures:** Next.js, NestJS, Express, FastAPI, Go, Spring and SQL are among the covered connections.
- **A Windows Terminal path remains:** visible commands need not depend on one open editor window.
- **It connects files to a request:** latest changes stay grouped by prompt and commit. You can find why an architecture part appeared faster than from a file difference alone.

## Cons
- **It can distract:** automatic follow may take focus from the file you are working on.
- **Undo may not reach the map:** an old agent change can remain visible after Undo ([#100](https://github.com/JJordan0C/owlr-ai/issues/100)).
- **The first AI scan uses tokens** and sends selected documentation and code structure to the provider.
- **It installs hooks:** review the settings added to the agent's command flow first.
- **There is no reduced-motion option yet** (#70); long live typing may bother some people.
- **A map is not a behavior test:** an API link can appear even when the request fails.
- **A static link is not a real request:** a map may show a call that sign-in, feature settings or runtime address never uses.
- **Large changes become busy:** many cards and live cursors may hide one important test failure. Do not keep follow on for every task.
- **Hooks change team behavior:** the extension joins an agent's existing hooks. If other tools use the same event, test each together.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,243** · Forks: **54** · Open issues/PRs: **8** · Last commit: [2026-12-29](https://github.com/JJordan0C/owlr-ai/commit/3111d85f70b3a594f171d6db249df2aa4683e04e) · Latest release: [v0.1.35](https://github.com/JJordan0C/owlr-ai/releases/tag/v0.1.35) (2026-12-29) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/JJordan0C/owlr-ai)
- Assessment (2026-12-30): **active** — opened on December 7, 2026, with frequent releases. The documentation and open items were reviewed; the extension was not installed.

## Best practices
- **Scenario:** First setup → **How to use:** Choose one agent, try it on a small project and check the link with `owlr status`.
- **Scenario:** Private code → **How to use:** Skip the AI scan, or read the content on the Review input screen before sending it.
- **Scenario:** Review → **How to use:** Go from the changed box to the file diff, then run the related test.
- **Scenario:** Undo → **How to use:** Scan the project again after Undo and compare the map with `git diff`.
- **Scenario:** First scan → **How to use:** Read what will be sent, checking that `.env` and private customer files were not selected. Then confirm through network activity that later scans do not call a model.
- **Scenario:** Live use → **How to use:** Turn on Auto only while investigating a bug. Keep it off while writing and review map changes at the end, reducing focus jumps.
- **Scenario:** Architecture review → **How to use:** Find a new route in the map, then send a test request. A green connection does not prove the API returns correct data.
- **Scenario:** Removing it → **How to use:** Check that hooks and the `owlr` command are removed too. Closing only the editor extension may leave an agent setting behind.
- **Scenario:** Team use → **How to use:** Make one small change with two agents first. Install for everyone only after names, cursors and change records do not mix; always confirm missing files in Git.

## Alternatives
- **atlas** — If you want Claude Code changes on a separate interactive page.
- **GitLens** — If line ownership and commit history matter more.
- **The VS Code Git view** — If reading the latest diff is enough.
- **dependency-cruiser** — If you will check dependency rules and graphs automatically in JavaScript.
- **Sourcegraph** — If you want symbol and call search in a large codebase rather than agent movement.

## Verdict summary
- ✅ **Use:** If you want to watch in your editor how an agent reads code and changes the architecture.
- ❌ **Skip:** If you cannot install agent hooks, want an editor free of distractions, or will only look at test results.
