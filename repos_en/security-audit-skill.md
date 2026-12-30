# security-audit-skill — a multi-stage security audit workflow for coding agents

**Repo:** https://github.com/cloudflare/security-audit-skill · **Language:** JavaScript (skill instructions mostly Markdown) · **License:** MIT

## What does it do?
This repository provides a skill that directs tool-using coding agents capable of spawning parallel subagents to conduct a security audit across a single codebase. It enforces a six-stage workflow spanning discovery and scope planning, vulnerability hunting, independent validation, and schema-checked reporting. It is not a traditional automated vulnerability scanner; output quality depends on the agents, the scope plan, and the execution environment.

**Repository layout.** Of 637 files in the [inspected Git tree](https://github.com/cloudflare/security-audit-skill/tree/ff8913ca900023b4b50b7d0db54fb9c321d7d29f), 7 sit at the root. Leading directories by file count include `bench/` (535), `skills/` (85) and `.github/` (6). The most frequent extensions under `bench/` account for 451 `.json`, 46 `.md` and 36 `.py` files. 1 source file matches test naming patterns, including [skills/security-audit/delegate/omp-source.test.py](https://github.com/cloudflare/security-audit-skill/blob/ff8913ca900023b4b50b7d0db54fb9c321d7d29f/skills/security-audit/delegate/omp-source.test.py). This counts files, not test cases or coverage. There is one GitHub Actions definition. See [.github/workflows/tests.yml](https://github.com/cloudflare/security-audit-skill/blob/ff8913ca900023b4b50b7d0db54fb9c321d7d29f/.github/workflows/tests.yml) for triggers and runner environments.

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
- **Data as of 2026-12-22:** Stars: **89,470** · Forks: **6,171** · Open issues/PRs: **44** · Last commit: **2026-12-17** · Latest release: **none** · Last push: 2026-12-17 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and push 2026-12-17; although no release is published, development continues in the 89,470-star and 6,171-fork repo, with 44 open issues/PRs.

**Development history.** The [30 commits examined on the default branch](https://github.com/cloudflare/security-audit-skill/commits/ff8913ca900023b4b50b7d0db54fb9c321d7d29f/) span 4 distinct dates from 2026-12-14 through 2026-12-17. Of these, 10 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-17 · ff8913c](https://github.com/cloudflare/security-audit-skill/commit/ff8913ca900023b4b50b7d0db54fb9c321d7d29f) — 6 additions and 5 deletions across 6 files. The largest line changes were in `skills/security-audit/examples/sparse-checkout/README.md` and `skills/security-audit/advise.test.cjs`.

- [2026-12-16 · 0f8d276](https://github.com/cloudflare/security-audit-skill/commit/0f8d276b99c3d6ad50bd37c919d8ee76f92c5ba9) — 35 additions and 8 deletions across 3 files. The largest line changes were in `skills/security-audit/delegate/run-agents.test.cjs` and `skills/security-audit/diff-review/gate.cjs`.

- [2026-12-16 · 1a5ad72](https://github.com/cloudflare/security-audit-skill/commit/1a5ad720191a34d5dee2ea9f269949a94f674960) — 71 additions and 7 deletions across 2 files. Files touched — `skills/security-audit/delegate/run-agents.test.cjs` and `skills/security-audit/delegate/run-agents.cjs`.

## Best practices
- **Scenario:** Auditing a small service → **How to use:** Keep the target and scope bounded first; if a sandbox is not ready, do not execute target code and do not report unverified findings as confirmed.
- **Scenario:** Pre-PR checks in CI → **How to use:** Do not make the skill a standalone security gate; route its output to developer review and run dependency scanning with a dedicated tool.
- **Scenario:** Re-scanning after a previous audit → **How to use:** Preserve the prior ledger and findings within the same project context; re-validate modified sources and open coverage units.
- **Scenario:** External contributions or untrusted test code → **How to use:** Test inside a sandbox that disables network access, strips environment variables, and restricts writes to dedicated temporary directories.

**Worked example.** Use a previously resolved internal access-policy change as a review exercise. Check that expected behavior, evidence and remediation are distinguishable. Deduplicate findings repeated across stages and keep a responsible human reviewer.

Related source — [SECURITY.md](https://github.com/cloudflare/security-audit-skill/blob/ff8913ca900023b4b50b7d0db54fb9c321d7d29f/SECURITY.md).

**Scope.** We inspected [README.md](https://github.com/cloudflare/security-audit-skill/blob/ff8913ca900023b4b50b7d0db54fb9c321d7d29f/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CONTRIBUTING.md](https://github.com/cloudflare/security-audit-skill/blob/ff8913ca900023b4b50b7d0db54fb9c321d7d29f/CONTRIBUTING.md) and [SECURITY.md](https://github.com/cloudflare/security-audit-skill/blob/ff8913ca900023b4b50b7d0db54fb9c321d7d29f/SECURITY.md).

## Alternatives
- CodeQL — when you need reproducible static analysis and CI integration across supported languages.
- Semgrep — when you need fast, customizable, rule-based code scanning.
- OWASP ZAP — when you want to dynamically test a running web application; not a replacement for source code auditing.

## Verdict summary
- ✅ **Use:** You want an agent-assisted, documented-scope, human-supervised code review, and can meet the sandboxing and cost requirements.
- ❌ **Skip:** You are looking for standalone automated security sign-off, comprehensive dependency CVE scanning, or an audit that executes target code without a sandbox.
