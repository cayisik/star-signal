# playwright-cli — Playwright browser control CLI for coding agents

**Repo:** https://github.com/microsoft/playwright-cli · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
Playwright CLI lets an agent launch a real browser via terminal commands, inspect pages, click and type, and capture snapshots and screenshots. Its recording feature can convert user actions into Playwright code; traces, console output, network requests, video, and multiple browser sessions can also be managed. It is not the Playwright test runner itself, but a separate CLI for interactive browser control with an agent.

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
- **Live (2026-12-03):** Stars: **15.621** · Forks: **977** · Open issues/PRs: **1** · Last push: 2026-11-30 · Latest release: **v0.1.25** (2026-11-18)
- Last commit: **19 October 2026** · Stars: **14.681** · Open issues: **1** · Latest release: **v0.1.22 (28 September 2026)**
- Assessment: **Active, though the CLI is young and at version 0.1.x.** The latest commit landed after the release; test attach, session, and browser-version behavior in your own environment before using it in production/CI.

## Best practices
- **Quick smoke test:** Open a named session, take a snapshot of the page, run the critical flow, and save screenshots of passing/failing states.
- **Repeatable test:** Explore/record the flow with the CLI; review the generated code, convert it into a Playwright Test file, and run it in CI.
- **Debugging:** Collect console, request, and trace output first; if the snapshot is too large, narrow down the relevant region with `--depth` or `find`.
- **Sensitive accounts:** Use a separate session/profile for each project; stay in an ephemeral profile if possible, enable `--persistent` only when necessary, and run `delete-data` afterward.
- **Production rollout:** Test agent actions in staging first; require explicit human approval for irreversible steps such as submitting forms, deleting, or purchasing.

## Alternatives
- **Playwright Test** — for writing deterministic, version-controlled e2e tests that run in CI.
- **Playwright MCP** — when a long-running agent loop, rich structural introspection, or a persistent browser context is the priority.
- **Browser-use / other browser skills** — if you want a different agent integration or higher-level browser agenting.

## Verdict summary
- ✅ **Use:** If your coding agent needs to open a local/staging web app in a browser, test it, inspect it, and gather evidence.
- ❌ **Skip:** If you expect a standalone permanent CI test suite, a strong security boundary, or fully deterministic browser automation.
