# dsh-superagent-prototype — Proactive coding agent prototype watching a single GitHub repo that acts only when authorized users or written rules request work

**Repo:** https://github.com/deepseek-ai/dsh-superagent-prototype · **Language:** TypeScript · **License:** MIT

## What does it do?
An experimental agent published as a DeepSeek Harness (DSH) plugin bundle: it watches a single GitHub repository, with optional Feishu integration. When an authorized person requests work or a written rule permits it, it opens a Ticket, executes the task in its own agent session and working directory, and posts the result (e.g., a pull request) back to the originating thread. It aims to minimize human attention: it only speaks up when human intervention is required or a usable result is ready, and its web dashboard lists only pending human action items. The README explicitly calls it a "research prototype, not an official DeepSeek product," and most of the code was written by coding agents.

## Use cases
- Testing an "always-on" maintenance agent that handles requests from issues/PRs/chat on one repo and opens PRs semi-autonomously
- Studying its "attention budget" model (graduated `observe` → `auto` authorization, policy versioning) to apply in your own agent system
- Inspecting the Router (persistent session that dispatches work) + Worker (isolated session with full toolset) architecture for your own orchestration
- Setting up a code-change workflow triggered from team chat via Feishu/Lark (optional `lark-cli` bot)
- Keeping an isolated DSH profile and managing approval policies, sources, and working directories from the web dashboard

## Pros
- Clear philosophy and well-written documentation: 9 numbered docs (philosophy, domain model, authorization, execution, dashboard, setup, architecture, cookbook) structured to read in sequence
- Safe defaults: `observe` mode logs "what it would do" first; bots don't count as explicit requests; auto-merge is off; every ticket records the policy version under which it was accepted
- Agent-assisted setup model: `SETUP.md` walks through setup step by step with prompts; version and profile separation are thoughtfully designed
- MIT license, TypeScript, single-command `pnpm check` (typecheck + tests + build)
- Rapid community interest with 25K stars and 3K forks; a solid reference for architecture and design discussions

## Cons
- Weak maintenance signals: single squashed commit (October 31, 2026), no commits since, no release tags, and Issues are disabled (0 open issues = no feedback channel)
- Not production-ready: the README notes there may be bugs and inconsistent style; several designs described in the docs aren't implemented in the prototype
- No security boundary: workers run unconfirmed commands as the operator's OS user; the blocklist is only a default, making a separate OS account mandatory
- Heavy setup and dependencies: Node 22.19+/24+, pnpm, tmux, Python 3.8+, gh ≥2.48, a separate GitHub bot account, a DSH profile, and pinned `@deepseek-ai/dsh@0.2.1-rc.3` (other versions must satisfy `engines.dsh`)
- `github.com` only (GitHub Enterprise is unsupported); Feishu is optional but requires `lark-cli` and a separate app
- Model provider is tied to the DSH profile; other backends are unverified, and community feedback (HN post at 9 points, no comments) lags far behind the star count

## Repo health
- **Live (2026-12-21):** Last commit: October 31, 2026 · Stars: **25,652** · Forks: **3,272** · Open issues: 0 (Issues tab disabled) · Latest release: none (no tags/releases; `package.json` is `0.1.0` private) · Last push: November 3, 2026 · Created: October 31, 2026
- Assessment: **stagnant** — published as a single-commit research prototype with no new commits or releases for ~7 weeks; high star/fork interest, but no visible active maintenance or issue tracking.

## Best practices
- **Separating attention budgets and permissions:** Read `000-philosophy.md` + `002-authorization.md` (~10 min), add an `observe`-style "log without applying" mode to your own triage bot first → then tighten the allowlist.
- **First test:** Set up a throwaway repo and a dedicated GitHub bot account (`gh-agent` wrapper) scoped solely to that repo; run it under a separate OS user with no access to real credentials.
- **Let your agent handle setup:** Tell your coding agent "Read SETUP.md in this repository and set up dsh-superagent with me"; keep the profile name (`superagent`) separate from your personal DSH profile and back up `stateDir`.
- **Roll out gradually:** Run in `observe` mode for a week, inspect "would accept" logs in the dashboard, then switch to `auto`; restrict auto-merge to small PRs with approval tied to the head commit.
- **Before updating:** Because there are no release tags, pin the commit hash; back up `stateDir`; and don't re-run the profile creation command during upgrades (it overwrites existing `cordis.patch.yml`).

## Alternatives
- **Claude Code / Codex + GitHub Actions** — if you want mature, auditable, event-triggered automation on a single repo instead of a proactive agent
- **OpenHands / SWE-agent** — if you want agents with community support and release history that turn open issues directly into PRs
- **GitHub Copilot coding agent** — if a managed solution with zero infra overhead and a built-in permission model is enough
- **Your own router+worker orchestration (LangGraph, OpenAI Agents SDK, etc.)** — if you only want to borrow the concepts (observe mode, policy versioning, single router) and implement them in your own stack
- **Plain DSH / DSH harness** — if one-off coding sessions are enough and you don't need the superagent layer

## Verdict summary
- ✅ **Use:** If you want to study super-agent design (router/worker, attention budgets, observe→auto authorization) or borrow patterns for your own agent; and you're ready to experiment on a low-risk test repo with a separate OS account and a separate GitHub bot account.
- ❌ **Skip:** If you need an agent that runs continuously in production with regular maintenance, releases, and issue tracking; if you want simple setup; on a sensitive repo where you can't give workers unconfirmed shell access; or if GitHub Enterprise or a model provider outside DeepSeek Harness is required.
