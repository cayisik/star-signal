# codex-chatgpt-web — Unofficial launcher that injects ChatGPT Web models (including Pro) into Codex's native model picker

**Repo:** https://github.com/miuuyy/codex-chatgpt-web · **Language:** TypeScript · **License:** MIT

## What does it do?
Uses an Electron launcher with an embedded browser to add your ChatGPT Web account's models to Codex's model/Effort list; messages go through your ChatGPT Web session without consuming Codex quota. "Full harness" mode connects ChatGPT to that Codex task's files, terminal, tools, and approvals via an outbound tunnel using the official `openai/tunnel-client` and an MCP bridge. "Zero Risk" mode disables browser automation completely and lets you paste and send the prepared prompt manually. Installation: downloadable launchers for macOS 13+ (arm64/x64), Windows x64, and Linux x64 (AppImage); Bun 1.4.0 is required to run from source.

## Use cases
- Using ChatGPT Web models (per the README: Luna/Think on Free/Go; Sol/Pro versions on paid accounts) in Codex tasks to spend ChatGPT Web limits instead of Codex quota
- Giving ChatGPT access to local files, terminal, tools, and approvals during coding tasks (Full harness + MCP)
- Manual copy-paste-send workflow for users wary of browser automation (Zero Risk)
- Delegating Web-to-Web subtasks from inside Codex (Compatibility V1 / Native subagent protocols)
- Experimenting without cluttering chat history (Temporary Chat enabled by default)
- Local diagnostics: Activity panel, Settings → Run doctor, and browser smoke test

## Pros
- ChatGPT Web models appear right in Codex's model picker with a "(Web)" suffix; UI, visuals, and workflow stay identical
- Full harness tunnel is outbound-only: no public IP, incoming port, or router forwarding needed; respects proxy settings
- Three risk tiers (Browser-only / Full harness / Zero Risk) let you choose the right automation level
- Mature engineering: cross-platform CI across three OSes, installers verifying SHA-256 manifests, profile-preserving updates, READMEs in four languages, plus architecture, security-model, and TROUBLESHOOTING docs
- MIT license; active development (weekly releases: v6.2.0 → v6.2.1 → v6.2.2) and a community of 97 discussions
- In Zero Risk mode, with `--auto-approve-tool-calls` off, approvals are granted via "Allow once," keeping unexpected actions on the safe side

## Cons
- Unofficial: drives the ChatGPT UI via browser automation, carrying OpenAI ToS/workspace policy violation and account-restriction risks; the README itself calls it "unofficial browser automation"
- Community reports of account restrictions: issue #119 ("Account banned"), #312 ("Suspicious activity" warning), and #575 (cooldown/limit discussion); the maintainer attributes these to abuse or multi-account usage, though exact causality isn't proven
- Selectors break on ChatGPT UI changes (v6.2.2 landed because a model row was renamed), requiring updates whenever the UI shifts
- Binaries aren't platform-signed: triggers macOS Gatekeeper and Windows SmartScreen warnings
- Sensitive credential surface: the browser profile stores cookies and the loopback listener is reachable by other processes under the same user; a single trusted machine is essential
- Maintenance depends on a single developer (394 contributions; very few from others) and setup is heavy: Full harness requires Developer Mode, workspace admin permission, tunnel + API key + the "Codex Native2" connector (with a step-by-step video walkthrough)

## Repo health
- **Data as of 2026-12-22:** Stars: **16,270** · Forks: **1,249** · Open issues/PRs: **14** · Last commit: **2026-12-07** · Latest release: **v6.2.2** (2026-12-07) · Last push: 2026-12-07 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and latest release on the same day: 2026-12-07, 16,270 stars; no new commits in the last 15 days.

## Best practices
- **Initial setup:** Download the build for your OS from Releases (or run `install-launcher.sh` / `install-launcher.ps1` with manifest verification) → sign into ChatGPT in the embedded browser → run the browser smoke test → load models → restart Codex once.
- **Risk-averse start:** Start with Browser-only, moving to Full harness only when tool access is needed. If account safety is top priority, pick Zero Risk mode (no page automation; you paste and send the prompt manually).
- **Full harness safety:** Set up the tunnel from the MCP page, add the `Codex Native2` connector (Authentication: None, Allow all actions) in ChatGPT Developer Mode, verify with "Verify runtime," and leave `--auto-approve-tool-calls` disabled so you approve manually.
- **Account hygiene:** One account on one trusted machine; never share the profile or run concurrent long automations across multiple devices; stop immediately if you see "Too many requests" or "Suspicious activity."
- **Diagnostics and updates:** Close the launcher before updating; run Settings → Run doctor after upgrading, and check TROUBLESHOOTING.md and `codex-chatgpt-web subagents status` if anything breaks.

## Alternatives
- **Official OpenAI Codex quota / ChatGPT plan** — ToS-safe with zero automation risk if you don't need an extra Web quota pool
- **ChatGPT Developer Mode + MCP/tunnel directly** — connects tools via the official connector without browser automation, though Web models won't appear in Codex's picker
- **Zero Risk mode inside this repo** — disables browser automation within the same tool if you don't want full automation
- **Manual copy-paste context transfer** — for one-off tasks without dependencies or risk; unsuitable for continuous workflows
- **Other browser bridges / extension wrappers** — generally less mature than this repo; audit the code and maintenance status before using

## Verdict summary
- ✅ **Use:** You already have a ChatGPT (Pro) subscription and want to use the Web model with tool access inside Codex's interface instead of your Codex quota; you knowingly accept the unofficial status and account-restriction risks; and you want an MIT-licensed, actively developed tool packaged for all three platforms.
- ❌ **Skip:** You can't risk an account suspension; you're on a corporate/company account with strict ToS policies; you'd be running an unsigned binary and a cookie-holding browser profile on an untrusted machine; or you expect zero configuration or guaranteed quota.
