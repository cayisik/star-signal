# playwright-cli — Playwright browser control CLI for coding agents

**Repo:** https://github.com/microsoft/playwright-cli · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
Playwright CLI lets an agent launch a real browser via terminal commands, inspect pages, click and type, and capture snapshots and screenshots. Its recording feature can convert user actions into Playwright code; traces, console output, network requests, video, and multiple browser sessions can also be managed. It is not the Playwright test runner itself, but a separate CLI for interactive browser control with an agent.

**Setup.** See [package.json](https://github.com/microsoft/playwright-cli/blob/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5/package.json) for the declared environment. Version constraint — `node >=20`. The dependency list includes `playwright` and `playwright-core`. Package scripts include `test`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 36 files in the [inspected Git tree](https://github.com/microsoft/playwright-cli/tree/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5), 12 sit at the root. Leading directories by file count include `skills/` (11), `.github/` (8) and `.claude/` (3). The most frequent extensions under `skills/` account for 11 `.md` files. 1 source file matches test naming patterns, including [tests/integration.spec.ts](https://github.com/microsoft/playwright-cli/blob/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5/tests/integration.spec.ts). This counts files, not test cases or coverage. There are 7 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/microsoft/playwright-cli/blob/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5/.github/workflows/ci.yml) and [.github/workflows/publish.yml](https://github.com/microsoft/playwright-cli/blob/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5/.github/workflows/publish.yml) for triggers and runner environments.

## Use cases
- Quickly testing web app user flows interactively with a coding agent
- Investigating bugs with screenshots, console logs, network requests, and traces
- Recording browser actions into reusable Playwright code
- Testing environments such as mobile viewports, reduced-motion, and color schemes
- Monitoring multiple browser sessions and taking over visually when needed

## Pros
- CLI calls and selectable snapshots aim to avoid pulling massive accessibility trees into the agent's context every time
- Agent skills can be added after installation via `playwright-cli install --skills`; it can also be used via `--help` without installing skills
- Headless by default with optional headed mode; named sessions can isolate different projects
- Offers trace, video, request/console inspection, and screenshot capture alongside browser control in a single interface
- Official Microsoft repo in the Playwright ecosystem with an Apache-2.0 license

## Cons
- **CLI ≠ permanent test suite:** Good for quick exploration and QA; for production tests that will run repeatedly, it is better to write Playwright Test files into the repo and run them in CI
- Requires Node.js 18+ and agent/terminal setup; involves managing global installation, version updates, and browser compatibility
- The repo is in the v0.1.x release series; package dependencies pin `1.64.0-alpha` for `playwright` and `playwright-core`. Pre-release dependencies should be checked for version stability
- Session cookies and storage persist across commands while the browser session is open, and are written to disk after closing with `--persistent`. Use a separate profile and data-cleanup policy for real accounts
- Remote page contents must be treated as untrusted data by the agent; do not blindly follow instructions on a page and do not allow writes/payments on sensitive accounts without human approval
- **Known open issue:** It has been reported that attach can hang without a timeout while waiting for `page.title()` on a half-initialized page

## Repo health
- **Data as of 2026-12-22:** Stars: **16,143** · Forks: **1,022** · Open issues/PRs: **0** · Last commit: **2026-12-21** · Latest release: **v0.1.27** (2026-12-17) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — last commit 2026-12-21, latest release 2026-12-17 (v0.1.27, 2026-12-17) and 0 open issues/PRs; regular release pace continues.

**Development history.** The [30 commits examined on the default branch](https://github.com/microsoft/playwright-cli/commits/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5/) span 15 distinct dates from 2026-11-10 through 2026-12-29. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-29 · 030f1f2](https://github.com/microsoft/playwright-cli/commit/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5) — 26 additions and 18 deletions across 3 files. The largest line changes were in `package-lock.json` and `README.md`.

- [2026-12-28 · 4a46fe9](https://github.com/microsoft/playwright-cli/commit/4a46fe96b342ef79565c8c78d6cff89e819c0684) — 5 additions and 5 deletions across 5 files. The largest line changes were in `.github/workflows/agent-release.yml` and `.github/workflows/agent-review.yml`.

## Best practices
- **Quick smoke test:** Open a named session, take a snapshot of the page, run the critical flow, and save screenshots of passing/failing states.
- **Repeatable test:** Explore/record the flow with the CLI; review the generated code, convert it into a Playwright Test file, and run it in CI.
- **Debugging:** Collect console, request, and trace output first; if the snapshot is too large, narrow down the relevant region with `--depth` or `find`.
- **Sensitive accounts:** Use a separate session/profile for each project; stay in an ephemeral profile if possible, enable `--persistent` only when necessary, and run `delete-data` afterward.
- **Production rollout:** Test agent actions in staging first; require explicit human approval for irreversible steps such as submitting forms, deleting, or purchasing.

**Worked example.** Add an item to a local cart and refresh in separate calls. If the cart empties, check session continuity. Restart in a clean profile to rule out cookies masking a failure.

Related source — [playwright.config.ts](https://github.com/microsoft/playwright-cli/blob/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5/playwright.config.ts).

## Alternatives

- **[jev-ultrafast](https://star-signal.winternai.workers.dev/en/repos/jev-ultrafast/)** — Fast web agent that selects from numbered page elements without looking at screenshots.
- **[playwright-mcp](https://star-signal.winternai.workers.dev/en/repos/playwright-mcp/)** — Playwright browser automation over MCP.
- **[ui-harness](https://star-signal.winternai.workers.dev/en/repos/ui-harness/)** — MCP control of Chrome and native Mac apps.

## Verdict summary
- ✅ **Use:** If your coding agent needs to open a local/staging web app in a browser, test it, inspect it, and gather evidence.
- ❌ **Skip:** If you expect a standalone permanent CI test suite, a strong security boundary, or fully deterministic browser automation.
