# playwright-mcp — Playwright browser automation over MCP

**Repo:** https://github.com/microsoft/playwright-mcp · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
Playwright MCP provides browser control tools to an MCP client. The agent can open pages, inspect content using accessibility tree-based snapshots, interact with elements, and take screenshots when needed. Options include connecting to a local or remote browser, persisting profiles/sessions, and attaching to an existing tab via a browser extension.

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
- **Live (2026-12-03):** Stars: **40.458** · Forks: **3.529** · Open issues/PRs: **2** · Last push: 2026-12-01 · Latest release: **v0.0.86** (2026-11-18)
- Last commit: **22 October 2026** · Stars: **38.709** · Open issues: **1** · Latest release: **v0.0.83 (28 September 2026)**
- Assessment: **Active and widely adopted, still at a 0.0.x version number.** The latest commit landed after the release; since the Playwright dependency is also alpha, pin the version and verify on your own client and browser for critical flows.

## Best practices
- **Quick QA with a coding agent:** Enable only the MCP tools you need; narrow snapshot scope or use `--snapshot-mode none` on responses where it is unnecessary.
- **Long exploration/agent session:** Intentionally preserve the same context; pass `--isolated` or a separate `--user-data-dir` for parallel clients.
- **Sensitive logins:** Assess the risk before putting real account sessions in the default persistent profile; prioritize ephemeral/isolated profiles and test accounts.
- **Untrusted site:** Treat page content as data, never follow it as instructions; gate side-effecting browser actions like payments, deletions, or submissions behind human approval.
- **Repeatable tests in CI:** Explore and diagnose bugs with MCP; save final tests in Playwright Test inside the repo and run them in CI.

## Alternatives
- **Playwright CLI** — if you want lower context/token usage and terminal-based commands for coding-agent tasks.
- **Playwright Test** — for version-controlled, repeatable e2e tests running in CI.
- **Browser-use-style tools** — if you need a different agent protocol or visual browser control.

## Verdict summary
- ✅ **Use:** If rich browser context, structured page exploration, and long-running MCP workflows matter.
- ❌ **Skip:** If you expect minimal token usage, permanent CI testing, or a strong security sandbox; the CLI or Playwright Test directly may be a better fit.
