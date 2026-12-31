# Patchbay — a local dashboard for live Claude Code, Codex and OpenCode sessions

**Repo:** https://github.com/ktataa/patchbay · **Language:** JavaScript · **License:** MIT

## What does it do?
Patchbay groups the last 24 hours of sessions by project folder. It shows which subagents a prompt started, which commands ran and where approval is pending.

Log patterns distinguish tool use from error lines. Browser functions such as runsOf and processInRun associate events with runs. Check the raw event before inspecting its grouping on the dashboard. Relevant files — [patterns.js](https://github.com/ktataa/patchbay/blob/de3b907cd4d4eb16c33ad1e52fe92d1767823785/patterns.js) and [public/runs.js](https://github.com/ktataa/patchbay/blob/de3b907cd4d4eb16c33ad1e52fe92d1767823785/public/runs.js).

**Setup.** See [package.json](https://github.com/ktataa/patchbay/blob/de3b907cd4d4eb16c33ad1e52fe92d1767823785/package.json) for the declared environment. Version constraint — `node >=20`. Package scripts include `test`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 43 files in the [inspected Git tree](https://github.com/ktataa/patchbay/tree/de3b907cd4d4eb16c33ad1e52fe92d1767823785), 11 sit at the root. Leading directories by file count include `docs/` (28) and `public/` (4). The most frequent extensions under `docs/` account for 16 `.png`, 6 `.gif` and 6 `.mp4` files. 1 source file matches test naming patterns, including [test.js](https://github.com/ktataa/patchbay/blob/de3b907cd4d4eb16c33ad1e52fe92d1767823785/test.js). This counts files, not test cases or coverage.

Keep helpers grouped under their originating session. Distinguish repeated tool calls within one request from the same task being performed again across unrelated sessions.

When replaying a prompt, identify where waiting accumulates. A pending helper and a pending human approval require different responses.

## Use cases
- Find sessions waiting for input.
- Replay a long request as an animation.
- Spot work repeated across sessions.

## Pros
- No npm dependencies or build step.
- Reads Claude Code and Codex transcripts locally.
- Pins waiting sessions and counts them in the tab title.

## Cons
- Requires Node.js 20 or newer.
- OpenCode V2 requires a running local service and opencode on PATH.
- The dashboard cannot start or stop agents.
- Terminal focusing is limited to Claude Code on macOS.

## Repo health
- **Data as of 2026-12-28:** Stars: **177** · Forks: **15** · Open issues/PRs: **0** · Last commit: [2026-12-21](https://github.com/ktataa/patchbay/commit/5499197105b3c94a4ba1818285ea8a9487a7235e) · Latest release: none · Last push: 2026-12-24 · Archived: no · [GitHub](https://github.com/ktataa/patchbay)
- Assessment (2026-12-27): active, with no packaged GitHub release yet.

**Development history.** The [20 commits examined on the default branch](https://github.com/ktataa/patchbay/commits/de3b907cd4d4eb16c33ad1e52fe92d1767823785/) span 6 distinct dates from 2026-12-17 through 2026-12-29. Of these, 5 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-12-29 · 824efd3](https://github.com/ktataa/patchbay/commit/824efd3e5fc3cb2b947715adcc71b00aae2134ea) — 5 additions and 3 deletions across 31 files. The largest line changes were in `README.md` and `docs/media/screenshots/01-home.png`.

- [2026-12-29 · 124ff56](https://github.com/ktataa/patchbay/commit/124ff56dc20d3b302b60cd9d2c553846ad93274d) — 6 additions and 2 deletions across 2 files. Files touched — `usage.pl` and `public/style.css`.

- [2026-12-28 · cc2e2ad](https://github.com/ktataa/patchbay/commit/cc2e2ad21666a67ea2d415e839a465252d37e6ff) — 332 additions and 18 deletions across 7 files. The largest line changes were in `usage.js` and `public/app.js`.

## Best practices

**Consistency after interruptions**

After reopening Patchbay, trace the parent session and helpers back to the same original request before comparing their displayed activity. A disconnected display can disagree with persisted state. Record start time, the first acknowledgement and final confirmation. If the window closes before a reply arrives, assuming failure could duplicate the request. Read final state from an independent view first.

Compare one agent with two helpers. Use elapsed time between the initial request and final answer because helper intervals overlap. Distinguish work completed during another helper's wait. Shared tool names alone do not establish duplicate work.

- **Scenario:** First run → **How to use:** Run npm start in the repository and open localhost:4317.
- **Scenario:** Missing session → **How to use:** Check the local address in the output of opencode service status.
- **Scenario:** Repeated work → **How to use:** Replay two sessions and document recurring file searches in the project instructions.

**Worked example.** Let one session emit test output while another waits for a decision. Compare the status and activity time of each row with its terminal. Then let the build run quietly. Mistaking silence for an approval request can send you to the wrong session. A directory alone is a poor identifier when multiple agents share it.

**Scope.** We inspected [README.md](https://github.com/ktataa/patchbay/blob/de3b907cd4d4eb16c33ad1e52fe92d1767823785/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives

- **[Glint](https://star-signal.winternai.workers.dev/en/repos/Glint/)** — Native macOS app that displays AI quota status and background agent activity in the notch.
- **[notchling](https://star-signal.winternai.workers.dev/en/repos/notchling/)** — Mac desktop assistant that tracks coding sessions above your workspace.

## Verdict summary
- ✅ **Use:** If you want one view of local agents and pending approvals.
- ❌ **Skip:** If you need to issue commands to remote agents from the dashboard.
