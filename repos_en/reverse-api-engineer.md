# reverse-api-engineer — tool that browses a site and turns hidden requests into a typed API client

**Repo:** https://github.com/kalil0321/reverse-api-engineer · **Language:** Python (vast majority) + TypeScript (web/MCP bridges) · **License:** MIT

## What does it do?
You give it a site and a target ("pull all jobs from Apple's careers page"), a browser — driven by you manually or by an AI agent — walks the site, and network traffic is recorded into an HAR file (a log of every request the browser made). Then the model reads that traffic and writes a typed API client that runs in Python, TypeScript, Go, Java, C#, PHP, Ruby, C, or PowerShell. Instead of picking XHR requests apart in DevTools and copying cURL commands, you get the endpoints the site actually uses as code. Useful when there is no official API or it isn't enough; unnecessary when an official API/SDK exists.

## Use cases
- Collecting data from sites with no/incomplete official APIs: job listings (Apple, Uber, Ashby examples included), Airbnb search, Steam charts, IKEA products
- Speeding up prototypes and internal scrapers: extracting hidden JSON endpoints, pagination, and query parameters in minutes instead of hours
- Installing it as a skill in a coding agent (Claude Code, Codex, Cursor, OpenCode) and saying "get me a typed client for this careers page"; embedding it in scripts via `--json` output
- Capturing on login-walled sites with your own Chrome session and cookies (your existing browser login is used)
- Fixing a capture without re-walking the site: regenerating or improving the client in another language from the recorded HAR (`engineer` mode)

## Pros
- **End-to-end pipeline:** capture (manual/agent) + client generation + running what was generated in the same CLI; 10 output languages, with examples (Apple, Uber, Ashby, IKEA, Mintlify, AutoScout24) in the repo
- **Multi-agent choice:** Claude by default; OpenCode, Codex, Cursor, Copilot, Hermes also supported. On the OpenCode side, free-model and local Ollama paths cut or remove the per-run API bill
- **Scriptable:** `--json`/`--json-stream` output, 0/1/2 exit codes, and an agent skill (`npx skills add kalil0321/reverse-api-engineer`) let other agents drive the CLI too
- **Privacy options:** in "isolated" mode the HAR is reduced locally to request structure only, credentials are masked, only a local Ollama model sees it, and no client is written before a secret scan passes; in the new version cookies/tokens are kept in `.env`
- **Actually maintained:** versioned PyPI install (`uv tool install reverse-api-engineer`), v0.18.0 came out on December 21, 2026; error messages and `--json` error types get clearer every release

## Cons
- **Model cost:** the tool is free (MIT) but the default Claude is paid; a publicly disclosed capture cost about $2.88. Free/weak models and Ollama may produce a poor or incomplete client on long traffic; Ollama needs 64K+ context
- **Not "every site":** aggressive bot detection can block the capture or force manual browsing; it stops at human checks like captcha/2FA. A Node version incompatibility (hanging on Node 26) has also been reported in the past
- **Generated code is a draft:** the model writes it, you review it. If the site changes its request schema, cookie, or token, the client breaks silently; retries, schema validation, and token refresh are yours to add. Also, `chrome-mcp` runs don't record an HAR, so you can't regenerate from the same capture
- **Installation friction:** Python 3.11+, Node 20.19+ for agent mode, Chrome 146+ for `chrome-mcp`, and remote-debugging approval (someone must accept Chrome's connection prompt at run start) are required. Intel Macs and 32-bit Windows are unsupported due to the `cryptography` dependency
- **Provider limits:** Hermes only does `engineer` (capture via another SDK), PowerShell output can't pass arguments, C output needs a POSIX toolchain; OpenCode 1 is rejected, OpenCode 2 is required
- **Legal and terms risk:** many sites ban automated extraction in their terms; personal data triggers KVKK/GDPR. Work only with permitted or public data. Open-issue notes on speed (~3s startup), a fixed 600s wait, and unhandled 429/5xx are still open

## Repo health
- **Data as of 2026-12-27:** Stars: **13,546** · Forks: **1,245** · Open issues/PRs: **23** · Last commit: [2026-12-26](https://github.com/kalil0321/reverse-api-engineer/commit/523fa9809818e04a296859d47a7f111666c966fb) · Latest release: [v0.19.0](https://github.com/kalil0321/reverse-api-engineer/releases/tag/v0.19.0) (2026-12-23) · Last push: 2026-12-26 · Archived: no · [GitHub](https://github.com/kalil0321/reverse-api-engineer)
- Original assessment: **active** — opened 23 December 2025, ~7.5K stars in about a year; latest release 2026-12-21, last commit 2026-12-22. Most contributions concentrate on a single developer (655 commits), i.e. fast maintenance but also key-person risk.

## Best practices
- **Scenario:** A job site with no official API → **How to use:** Run a pre-check with `agent --dry-run` first; phrase the target as data, not clicks ("all open roles including title, location, team, and pagination"). On public data, capture with HAR via the `auto` provider so you can fix it later with `engineer` without re-walking the site.
- **Scenario:** A login-walled internal panel → **How to use:** Drive your own Chrome with `chrome-mcp`; Chrome 146+ and automatic connection under `chrome://inspect/#remote-debugging` must be on, and someone must be at the machine to accept the approval prompt at run start. Since no HAR is kept, write the target precisely the first time.
- **Scenario:** A sensitive site → **How to use:** Use `isolated: true` + a local Ollama (64K+ context, tool-calling model) and an `allowed_origins` restriction; run `--dry-run` first for policy/model checks. Don't paste HAR contents into chat or commits.
- **Scenario:** Embedding in a production service (e.g. a FastAPI scraper) → **How to use:** Don't put the generated client straight into the handler; wrap the blocking call with `asyncio.to_thread` and validate with a Pydantic v2 boundary (`extra="ignore"`). Add retries and token refresh in your own layer.
- **Scenario:** Automating with an agent → **How to use:** Install the skill with `npx skills add kalil0321/reverse-api-engineer`; start a long capture in the background with `--json-stream`, don't open a second capture, and when it finishes verify with `run <run_id> --json` that the output contains real data.

## Alternatives
- **DevTools + manual cURL / mitmproxy HAR analysis** — full control and no model cost; legal risk is lower for one-off work too, but it takes hours. Choose this if you don't want speed.
- **Spectral** — the same idea as an MCP-tool-producing variant; choose it if you need tools an agent calls directly, rae if you need a ready-made code client.
- **Scrapling / hand-written Playwright** — these are the production scrapers if you already know the endpoints; rae is the discovery stage, not the scraping pipeline.
- **browser-use / agent-browser alone** — for multi-step browser-task automation; rae's `agent-browser` provider already uses it, and rae layers on top when the job is endpoint extraction, not tasks.
- **Official API/SDK** — always this first when it exists; rae's own skill even says "skip if the official API does the job."

## Verdict summary
- ✅ **Use:** If you're prototyping or collecting from a site with no or insufficient official API, if Claude Code/Codex/OpenCode are already your daily tools, if you want to regenerate the same traffic repeatedly from an HAR capture, or if you'll work on a sensitive site in isolated local mode.
- ❌ **Skip:** If an official API/SDK already does the job; if the site's terms ban automated extraction or you're handling personal data; if you expect an unattended pipeline on strong-bot-detection, captcha/2FA sites; on Intel Macs/32-bit Windows, without anyone present to approve the Chrome prompt, or without a model budget; or if you plan to put generated code into production unreviewed.
