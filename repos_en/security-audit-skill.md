# security-audit-skill — a multi-stage security audit workflow for coding agents

**Repo:** https://github.com/cloudflare/security-audit-skill · **Language:** JavaScript (skill instructions mostly Markdown) · **License:** MIT

## What does it do?
This repository provides a skill that directs tool-using coding agents capable of spawning parallel subagents to conduct a security audit across a single codebase. It enforces a six-stage workflow spanning discovery and scope planning, vulnerability hunting, independent validation, and schema-checked reporting. It is not a traditional automated vulnerability scanner; output quality depends on the agents, the scope plan, and the execution environment.

## Use cases
- Mapping trust boundaries and attack surfaces in a codebase
- Systematically executing security checks against a scope ledger
- Having a separate agent attempt to validate candidate findings
- Structuring findings as `confirmed`, `needs_validation`, and `rejected`
- Tracking prior findings and coverage gaps across repeat audits on the same codebase

## Pros
- Designs adversarial challenge into the workflow through six stages and separate validator agents
- Enforces output formatting via JSON schemas and zero-dependency Node.js validators
- Separates uncertain findings as `needs_validation` instead of presenting them as confirmed
- Includes dedicated attack-class guides for a wide range of target types
- MIT-licensed, with documented installation and usage examples

## Cons
- Requires a tool-using coding agent capable of running parallel subagents plus Node.js; compatibility cannot be assumed across all agent platforms
- Executing target code requires an OS-level sandbox that blocks outbound network access, restricts resources, and isolates writes. Without one, dynamic validation must not be run and findings may remain uncertain
- Token, time, and compute costs can be high; iterative audits improve coverage but also increase spend
- Output accuracy depends on the quality of discovery and the scope ledger; bug classes outside the instructions may be missed
- Does not replace scans requiring external data sources such as dependency CVEs; standalone package scanners are still needed

## Repo health
- **Live (2026-12-03):** Stars: **81,783** · Forks: **5,580** · Open issues/PRs: **149** · Last push: 2026-09-14 · Latest release: none
- Last commit: September 14, 2026 · Stars: 40,779 · Open issues: 79 · Latest release: None
- Assessment: **Active, though the last commit is aging** — the repo is not archived and appeared updated on GitHub on October 23, 2026, though the last commit dates to September 14, 2026. Issues also cover validator, setup, and compatibility topics; a high star count is no guarantee of active maintenance. Data is from the October 23, 2026 API snapshot.

## Best practices
- **Scenario:** Auditing a small service → **How to use:** Keep the target and scope bounded first; if a sandbox is not ready, do not execute target code and do not report unverified findings as confirmed.
- **Scenario:** Pre-PR checks in CI → **How to use:** Do not make the skill a standalone security gate; route its output to developer review and run dependency scanning with a dedicated tool.
- **Scenario:** Re-scanning after a previous audit → **How to use:** Preserve the prior ledger and findings within the same project context; re-validate modified sources and open coverage units.
- **Scenario:** External contributions or untrusted test code → **How to use:** Test inside a sandbox that disables network access, strips environment variables, and restricts writes to dedicated temporary directories.

## Alternatives
- CodeQL — when you need reproducible static analysis and CI integration across supported languages.
- Semgrep — when you need fast, customizable, rule-based code scanning.
- OWASP ZAP — when you want to dynamically test a running web application; not a replacement for source code auditing.

## Verdict summary
- ✅ **Use:** You want an agent-assisted, documented-scope, human-supervised code review, and can meet the sandboxing and cost requirements.
- ❌ **Skip:** You are looking for standalone automated security sign-off, comprehensive dependency CVE scanning, or an audit that executes target code without a sandbox.
