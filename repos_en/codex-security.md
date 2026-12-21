# codex-security — OpenAI's open-source CLI + TypeScript SDK that finds, validates, and fixes vulnerabilities in a codebase

**Repo:** https://github.com/openai/codex-security · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
OpenAI's Codex Security command-line tool and TypeScript SDK: scans a codebase to build a threat model, validates suspected findings, analyzes exploit chains (one vulnerability making another exploitable) and dependency reachability, and optionally suggests patches. Runs from the terminal via `cs scan .`, as a plugin inside Codex, in CI via GitHub Action, or embedded into your own tool via SDK/MCP. The software is Apache-2.0 and free; however, scans consume model tokens, meaning the actual cost is your ChatGPT plan or OpenAI/compatible API bill.

## Use cases
- Quick terminal scans: `npm i -g @openai/codex-security`, `cs login`, `cs scan .`; with scope and depth flags such as `--path src`, `--exclude-path examples/`, `--diff origin/main`, `--mode deep`
- CI / GitHub Actions: weekly workflow, `CODEX_SECURITY_API_KEY` secret, SARIF/HTML/CSV/JSON export, failing PRs with `--fail-on-severity`
- Pre-PR diff scans (`--diff`, `--working-tree --base`) and fixing + verifying findings with `cs patch` / `--mode multi-pass`
- Embedding into custom security automation via the TypeScript SDK (`new CodexSecurity().run(".")`) or MCP mode
- Generating threat models and `SECURITY.md` drafts; importing and validating findings from sources like Semgrep/CodeQL SARIF, Trivy/Grype, ModelScan, and HackerOne

## Pros
- Official OpenAI project, Apache-2.0, and very lively: v0.15.0 release on December 21, 2026, daily commits, 14,829 stars / 1,216 forks
- Agentic reasoning beyond rule matching: threat modeling, default exploit-chain analysis, dependency reachability, multi-pass patch review
- Broad input surface: CLI, SDK, GitHub Action, Codex plugin, MCP, SARIF/HTML report
- Provider flexibility: OpenAI, Amazon Bedrock, OpenRouter, Fireworks AI
- Python dependency removed in v0.15.0; now requires only modern Node.js (22.22.2+ / 24.15+ / 26)

## Cons
- Unpredictable cost: in an independent review on v0.1.1 in July 2026, a 9-line repo hit the budget cap between $1.46 and $8.54 in five out of five runs without producing a single finding; cost depends on the agent's loop rather than line count, and `--max-cost` is a threshold rather than a hard brake (overruns of 0.5%–46% observed). Note: 15 releases have passed since then, so current cost should be re-measured
- Trusted Access for Cyber gate: a developer on Hacker News reported a 40+ minute scan hitting a "cybersecurity risk" flag and consuming 25% of their weekly credits; full-repo scans may require additional access approval—neither a plan nor an API key guarantees it
- New and fast-breaking project: 0.1.0 → 0.15.0 in 5 months; Node version requirements, plugin protocol, CLI commands, and auth flow changed between versions—version pinning is essential
- 191 open issues/PRs (mostly PRs); medium maturity signal, API and behavior remain fluid
- Sees source code only: cannot catch CORS/TLS/deploy config, runtime authorization, or object-level access bugs; uneven language coverage (strong in Python/JS/TS/Go/Java, lagging in Ruby/PHP/Kotlin — secondhand report)
- Reports may contain source code, credentials, and vulnerability details; redaction is needed before sharing. Code leaves your machine (sent to the model provider)
- "Free" applies only to the software: actual scans consume ChatGPT plan quota or API credits

## Repo health
- **Live (2026-12-21):** Stars: **14,829** · Forks: **1,216** · Open issues/PRs: **191** · Last commit: 2026-12-21 (today) · Latest release: **v0.15.0** (2026-12-21, `npm-v0.15.0` / `action-v0.15.0`) · Created: 2026-07-13 · Last push: 2026-12-21 · Not archived
- Assessment: **active** — 5-month-old repo; daily commits, weekly releases, large team; moving fast in an early maturity stage.

## Best practices
- **Pilot: metered first scan on a non-sensitive repo:** Start with `cs scan . --path src --max-cost 3`; measure output quality and actual cost. `--mode deep` and `--include-dependencies` mean extra turns—enable only after seeing baseline costs.
- **Budget protection:** Set `--max-cost` noticeably below your real ceiling (it can overrun by an in-flight worker turn); pin the installed Action version in CI to a full commit SHA and run one test scan when upgrading.
- **CI setup:** Add `CODEX_SECURITY_API_KEY` as a secret, run initially in report mode without `--fail-on-severity`, point `CODEX_SECURITY_STATE_DIR` to a path outside the repo, and save output as an artifact remembering the report may contain secrets.
- **Don't rush pre-commit hooks:** Before rolling out `cs install-hook` team-wide, measure the duration and cost of a single diff scan on your own codebase; diff scope doesn't shrink per-turn context, so it's not a cheap path.
- **Combine with other scanners:** Pass Semgrep/CodeQL alerts via `--leads ../results.sarif` for validation; reduce noise with `--exclude-path examples/` and cost with `--no-chaining`.
- **Non-OpenAI endpoints:** `OPENAI_API_KEY` alone doesn't redirect requests; a `--codex 'model_providers.<name>.base_url=...'` TOML override is required and the endpoint must support the Responses API.
- **Don't blind-merge patches:** Run `cs patch` output through tests/linting; `--mode multi-pass` burns more tokens, so use it only on critical findings.

## Alternatives
- **Semgrep** — if deterministic, cost-predictable rule-based scanning suffices; free tier up to 10 contributors
- **Snyk** — if dependency, container, and open-source risk are the priority and you want mature commercial support
- **GitHub Code Security / CodeQL** — if classic SAST built into GitHub PR workflows (free on public repos) is enough
- **Claude Code Security** — similar agentic security scanning if you work in the Claude ecosystem
- **ZeroPath / Strix** — alternatives offering exploit validation and a different pricing model
- **Existing linters + manual security review** — if baseline checks suffice without taking on AI scan costs

## Verdict summary
- ✅ **Use:** You want to add an agentic security eye to your codebase and can measure and accept the scan cost; wiring threat model + validated findings + patch suggestions into CI via CLI/SDK/GitHub Action makes your workflow easier; or you're in the OpenAI/Codex ecosystem and want an official Apache-2.0 tool.
- ❌ **Skip:** Fixed, predictable scanning budgets are mandatory; you expect full-repo scans to run unobstructed with just an API key (Trusted Access approval may be required); your codebase is heavily Ruby/PHP/Kotlin; you need coverage for deploy/runtime config and object-level authorization risks; your team runs below Node 22.22.2; or you don't have the budget to test whether cost/reliability issues are resolved in the latest release.
