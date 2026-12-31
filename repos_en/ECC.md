# ECC — A package combining skills, instincts, memory, and security layers under the claim of an "agent harness operating system"

**Repo:** https://github.com/affaan-m/ECC · **Language:** JavaScript · **License:** MIT

## What does it do?
It describes itself as an "agent harness performance optimization system": bundling skills, "instincts", memory, security, and research-first development practices into a single package. It installs into harnesses like Claude Code, Codex, and OpenCode to improve agent behavior, workflow, and context management. Rather than a single skill, it is a framework that attempts to intervene in the entire operating environment around the agent.

**Setup.** See [package.json](https://github.com/affaan-m/ECC/blob/20601d77d71c3a2b67ce175f622610251143ff4e/package.json) for the declared environment. Version constraint — `node >=18`. The dependency list includes `@iarna/toml`, `ajv`, `js-yaml`, `sql.js` and `zod`. Package scripts include `lint`, `test:plugin-setup-platform`, `test:grok:native` and `test:validators`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 5270 files in the [inspected Git tree](https://github.com/affaan-m/ECC/tree/20601d77d71c3a2b67ce175f622610251143ff4e), 40 sit at the root. Leading directories by file count include `docs/` (1593), `tests/` (694) and `skills/` (678). The most frequent extensions under `docs/` account for 1578 `.md`, 6 `.json` and 3 `.sarif` files. 727 source files match test naming patterns, including [tests/run-all.js](https://github.com/affaan-m/ECC/blob/20601d77d71c3a2b67ce175f622610251143ff4e/tests/run-all.js) and [tests/__init__.py](https://github.com/affaan-m/ECC/blob/20601d77d71c3a2b67ce175f622610251143ff4e/tests/__init__.py). This counts files, not test cases or coverage. There are 15 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/affaan-m/ECC/blob/20601d77d71c3a2b67ce175f622610251143ff4e/.github/workflows/ci.yml) and [.github/workflows/npmscan.yml](https://github.com/affaan-m/ECC/blob/20601d77d71c3a2b67ce175f622610251143ff4e/.github/workflows/npmscan.yml) for triggers and runner environments.

## Use cases
- Binding agent behavior (planning, research, verification) to a standardized workflow.
- Centrally managing skills and "instinct" rules.
- Adding cross-session memory and context management.
- Pre-defining security rules (permissions, dangerous commands).
- Aligning team-wide agent usage around a shared framework.
- Achieving consistent behavior across different harnesses (Claude Code / Codex / OpenCode).

## Pros
- **Ambitious scope:** Combines skills, memory, security, and research practices in one package, reducing the need to stitch separate tools together.
- **Multi-harness support:** Targets multiple environments including Claude Code, Codex, and OpenCode.
- **MIT license:** Open for commercial use and modification.
- **Multilingual documentation:** Includes Arabic, Portuguese, and Chinese READMEs alongside English—a sign of broad community reach.
- **Active:** 4,701 files, last commit October 30, 2026, 19 releases (v2.2.3 on October 1, 2026).
- **Inspectable structure:** File-based skill and rule definitions allow reading components individually.

## Cons
- **Unrealistic star count:** 294,925 stars puts it in the same league as GitHub's most-starred repositories. Despite its broad scope, this ratio is hard to explain via organic growth; popularity should not be read as **verified quality**.
- **"Harness OS" claim is abstract:** There are no benchmarks or case studies measuring exactly what improves and by how much.
- **Massive surface area:** 4,701 files and 61 MB; auditing all of it is unrealistic. Installing a package that **directly hooks into the harness** without reading it carries supply-chain risk.
- **Security layer paradox:** The package introduces its own security rules, yet you have to trust it first; validating its permission model against your own threat model is mandatory.
- **201 open issues** and a high file count create maintenance burden and consistency risks.
- **Sparse release notes:** 19 releases in 10 months—rapid growth, but weak release discipline.
- **Hard to uninstall:** Deep integration can make clean removal difficult if issues arise.

## Repo health
- **Data as of 2026-12-22:** Stars: **326,426** · Forks: **47,668** · Open issues/PRs: **212** · Last commit: **2026-12-21** · Latest release: **v2.2.3** (2026-10-01) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-21 and last push 2026-12-22; reached 326,426 stars/47,668 forks, but the latest release is stuck at v2.2.3 on 2026-10-01 (82 days) and 212 open issues/PRs have accumulated.

**Development history.** The [30 commits examined on the default branch](https://github.com/affaan-m/ECC/commits/20601d77d71c3a2b67ce175f622610251143ff4e/) span 5 distinct dates from 2026-12-25 through 2026-12-30. Of these, 7 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

## Best practices
- **Scenario:** Initial setup → **How to use:** Don't install everything. Read `skills/` and the security rules first, then allowlist only the 3–5 modules you actually need.
- **Scenario:** Security → **How to use:** Compare the permission/command rules against your own threat model; disable any "allow everything" defaults. Restrict network access and file-write scope.
- **Scenario:** Verification → **How to use:** Run the same benchmark task set before and after installation; compare metrics like number of changed files, test pass rate, and unnecessary refactors.
- **Scenario:** Rollback → **How to use:** Install in a separate branch or directory and document full removal steps; test components that directly touch `.git` in an isolated environment first.
- **Scenario:** Teams → **How to use:** Pin the version, review updates via PRs, and inspect the diff of rule files on every upgrade.

**Worked example.** Enable one project rule and compare hooks triggered by manual and agent changes. Check duplicate tests after adding a second package.

Related source — [COMMANDS-QUICK-REF.md](https://github.com/affaan-m/ECC/blob/20601d77d71c3a2b67ce175f622610251143ff4e/COMMANDS-QUICK-REF.md).

## Alternatives

- **[101-percent-of-astra-6.3](https://star-signal.winternai.workers.dev/en/repos/101-percent-of-astra-6.3/)** — 16 Codex skills and a separate Astra profile.
- **[agent-skills](https://star-signal.winternai.workers.dev/en/repos/agent-skills/)** — software lifecycle skills for AI coding agents.
- **[superpowers](https://star-signal.winternai.workers.dev/en/repos/superpowers/)** — For teams that want to clarify requirements, write tests first and implement a plan in stages with a coding agent.

## Verdict summary
- ✅ **Use if:** You want to standardize your agent workflow end-to-end and have time to cherry-pick individual modules and audit the security rules.
- ❌ **Skip if:** You plan to install the entire package as an "all-in-one" solution; you want measured proof of benefit; or you would run a package that deeply hooks into your harness without reading it first.
