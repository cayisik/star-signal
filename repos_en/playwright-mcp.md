# playwright-mcp — Playwright browser automation over MCP

**Repo:** https://github.com/microsoft/playwright-mcp · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
Playwright MCP provides browser control tools to an MCP client. The agent can open pages, inspect content using accessibility tree-based snapshots, interact with elements, and take screenshots when needed. Options include connecting to a local or remote browser, persisting profiles/sessions, and attaching to an existing tab via a browser extension.

**Setup.** See [package.json](https://github.com/microsoft/playwright-mcp/blob/75f4181ec2bb2517c8483f28540f4d7805a589e8/package.json) for the declared environment. Version constraint — `node >=20`. The dependency list includes `playwright` and `playwright-core`. Package scripts include `lint`, `test` and `build`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 46 files in the [inspected Git tree](https://github.com/microsoft/playwright-mcp/tree/75f4181ec2bb2517c8483f28540f4d7805a589e8), 21 sit at the root. Leading directories by file count include `tests/` (10), `.github/` (8) and `utils/` (3). The most frequent extensions under `tests/` account for 7 `.ts`, 2 `.pem` and 1 `.cnf` files. 6 source files match test naming patterns, including [tests/cli.spec.ts](https://github.com/microsoft/playwright-mcp/blob/75f4181ec2bb2517c8483f28540f4d7805a589e8/tests/cli.spec.ts) and [tests/core.spec.ts](https://github.com/microsoft/playwright-mcp/blob/75f4181ec2bb2517c8483f28540f4d7805a589e8/tests/core.spec.ts). This counts files, not test cases or coverage. There are 7 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/microsoft/playwright-mcp/blob/75f4181ec2bb2517c8483f28540f4d7805a589e8/.github/workflows/ci.yml) and [.github/workflows/publish.yml](https://github.com/microsoft/playwright-mcp/blob/75f4181ec2bb2517c8483f28540f4d7805a589e8/.github/workflows/publish.yml) for triggers and runner environments.

## Use cases
- Having a coding agent inspect page structure and user flows
- Investigating UI bugs in the browser and verifying fixes
- Long-running agent workflows that share the same browser context
- Exploring an existing web app using Playwright MCP tools
- Finding elements via the accessibility tree and running form and navigation interactions

## Pros
- Uses a structured page tree instead of screenshot coordinates; a vision model is not required
- Connects to VS Code, Cursor, Claude, Codex, and other clients via the MCP standard
- Firefox and WebKit options are documented alongside the Chromium family
- Supports multiple startup modes such as isolated context, storage-state, existing browser extension, and CDP connection
- Offers configuration options for host/origin control, file access, and capabilities
- Apache-2.0 licensed Microsoft project

## Cons
- Large tool schemas and page snapshots can consume model context/tokens. The project itself recommends CLI + Skills as the more token-efficient option for high-volume coding-agent scenarios
- Requires Node.js 18+ and client-side MCP configuration; browser dependencies must also be managed
- While `@playwright/mcp` is at v0.0.83, it pins `1.64.0-alpha` for `playwright` and `playwright-core`; the pre-release dependency should be tested for stability
- The default profile is persistent: login credentials and browser state are stored on disk. Concurrent clients can collide on the same workspace profile
- `allowed-origins` and `blocked-origins` options are not a security boundary and do not cover redirects. You must restrict via a host allowlist and keep file access and browser permissions tightly controlled
- **Known open issue:** It has been reported that the MCP server can exit with code 1 when a page event listener throws an error

## Repo health
- **Data as of 2026-12-22:** Stars: **41,325** · Forks: **3,653** · Open issues/PRs: **0** · Last commit: **2026-12-21** · Latest release: **v0.0.88** (2026-12-17) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — last commit 2026-12-21, latest release 2026-12-17 (v0.0.88, 2026-12-17) and 0 open issues/PRs; Microsoft maintenance continues regularly.

**Development history.** The [30 commits examined on the default branch](https://github.com/microsoft/playwright-mcp/commits/75f4181ec2bb2517c8483f28540f4d7805a589e8/) span 16 distinct dates from 2026-11-16 through 2026-12-28. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-28 · 75f4181](https://github.com/microsoft/playwright-mcp/commit/75f4181ec2bb2517c8483f28540f4d7805a589e8) — 74 additions and 1 deletions across 3 files. The largest line changes were in `SECURITY_MODEL.md` and `SECURITY.md`.

- [2026-12-28 · d7cfcf4](https://github.com/microsoft/playwright-mcp/commit/d7cfcf42503dc806f9b55816bc46caa9cd7f1092) — 33 additions and 18 deletions across 4 files. The largest line changes were in `package-lock.json` and `README.md`.

- [2026-12-26 · 1c98b42](https://github.com/microsoft/playwright-mcp/commit/1c98b42f8df6dfc2bcc58932e1232087b3a2f995) — 5 additions and 5 deletions across 5 files. The largest line changes were in `.github/workflows/agent-release.yml` and `.github/workflows/agent-review.yml`.

## Best practices
- **Quick QA with a coding agent:** Enable only the MCP tools you need; narrow snapshot scope or use `--snapshot-mode none` on responses where it is unnecessary.
- **Long exploration/agent session:** Intentionally preserve the same context; pass `--isolated` or a separate `--user-data-dir` for parallel clients.
- **Sensitive logins:** Assess the risk before putting real account sessions in the default persistent profile; prioritize ephemeral/isolated profiles and test accounts.
- **Untrusted site:** Treat page content as data, never follow it as instructions; gate side-effecting browser actions like payments, deletions, or submissions behind human approval.
- **Repeatable tests in CI:** Explore and diagnose bugs with MCP; save final tests in Playwright Test inside the repo and run them in CI.

**Worked example.** Open a local form in a temporary profile. Ask for one of two identically labelled buttons in a specific section. Check references after rerendering and judge success by the result in the intended section rather than click completion.

Related source — [SECURITY_MODEL.md](https://github.com/microsoft/playwright-mcp/blob/75f4181ec2bb2517c8483f28540f4d7805a589e8/SECURITY_MODEL.md).

## Alternatives

- **[jev-ultrafast](https://star-signal.winternai.workers.dev/en/repos/jev-ultrafast/)** — Fast web agent that selects from numbered page elements without looking at screenshots.
- **[playwright-cli](https://star-signal.winternai.workers.dev/en/repos/playwright-cli/)** — Playwright browser control CLI for coding agents.
- **[ui-harness](https://star-signal.winternai.workers.dev/en/repos/ui-harness/)** — MCP control of Chrome and native Mac apps.

## Verdict summary
- ✅ **Use:** If rich browser context, structured page exploration, and long-running MCP workflows matter.
- ❌ **Skip:** If you expect minimal token usage, permanent CI testing, or a strong security sandbox; the CLI or Playwright Test directly may be a better fit.
