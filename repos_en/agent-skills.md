# agent-skills — software lifecycle skills for AI coding agents

**Repo:** https://github.com/addyosmani/agent-skills · **Language:** JavaScript · **License:** MIT

## What does it do?
agent-skills is a collection of 25 skills designed to guide coding agents step by step from idea to production. It structures the workflow across six phases: **Define → Plan → Build → Verify → Review → Ship**. For this flow, it provides nine slash commands, four specialist review agents, and shared checklists. The skills contain instructions and methodology; it is not a software product that runs agent-written code or guarantees correctness.

**Repository layout.** Of 306 files in the [inspected Git tree](https://github.com/addyosmani/agent-skills/tree/abeb209c43eb9fff62ab078d48c16d8d11d6257c), 8 sit at the root. Leading directories by file count include `evals/` (141), `skills/` (55) and `scripts/` (25). The most frequent extensions under `evals/` account for 75 `.md`, 28 `.json` and 21 `.js` files. 16 source files match test naming patterns, including [hooks/sdd-cache-test.sh](https://github.com/addyosmani/agent-skills/blob/abeb209c43eb9fff62ab078d48c16d8d11d6257c/hooks/sdd-cache-test.sh) and [scripts/run-evals-test.js](https://github.com/addyosmani/agent-skills/blob/abeb209c43eb9fff62ab078d48c16d8d11d6257c/scripts/run-evals-test.js). This counts files, not test cases or coverage. There is one GitHub Actions definition. See [.github/workflows/test-plugin-install.yml](https://github.com/addyosmani/agent-skills/blob/abeb209c43eb9fff62ab078d48c16d8d11d6257c/.github/workflows/test-plugin-install.yml) for triggers and runner environments.

## Use cases
- Turning an ambiguous idea into a specification and small implementation steps
- Test-driven development and systematic debugging
- Code, security, and web performance reviews
- CI/CD, observability, documentation, and releasing
- Preparing a feature for production with human approvals

## Pros
- Covers not only writing code, but also design, testing, security, and release stages
- Includes 25 skills, 9 commands, 4 specialist personas, and shared reference checklists including Definition of Done
- Installation paths documented for Claude Code, Codex, Cursor, Copilot, and other agents; supports installing across 70+ agents via `npx skills`
- Anti-rationalization prompts and verifiable exit criteria aim to reduce skipped steps
- Includes eval infrastructure for testing skill definitions and routing
- MIT-licensed; adaptable to team standards

## Cons
- **Process overhead:** Spec, plan, and review steps can feel heavy for small changes; while `/build auto` speeds things up, it does not remove plan approval and verification
- Rules rely on the agent following instructions; the TDD flow is not a substitute for real tests and CI evidence
- Feature parity is uneven across agents: for instance, Copilot lacks Claude Code slash commands, so skills are invoked by name
- When installing a single skill with `npx skills`, the shared `references/` files at the repo root are not copied; tracked in issue #361, this may require extra setup
- Broad guidelines may conflict with a team's architecture, testing, or release standards
- Stars and popularity are not proof of the quality or security of generated code

## Repo health
- **Data as of 2026-12-22:** Stars: **126,127** · Forks: **13,117** · Open issues/PRs: **122** · Last commit: **2026-12-19** · Latest release: **0.6.20** (2026-12-19) · Last push: 2026-12-19 · Archived: no
- Assessment (2026-12-22): **active** — last commit and release 0.6.20 came out the same day on 2026-12-19; development is fast with 126,127 stars.

**Development history.** The [30 commits examined on the default branch](https://github.com/addyosmani/agent-skills/commits/abeb209c43eb9fff62ab078d48c16d8d11d6257c/) span 3 distinct dates from 2026-12-28 through 2026-12-30. Of these, 23 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-30 · abeb209](https://github.com/addyosmani/agent-skills/commit/abeb209c43eb9fff62ab078d48c16d8d11d6257c) — 5 additions and 5 deletions across 5 files. The largest line changes were in `.agents/plugins/marketplace.json` and `.claude-plugin/marketplace.json`.

- [2026-12-29 · f5f942e](https://github.com/addyosmani/agent-skills/commit/f5f942e2fa0b35dc089fa3df4ddea8d8962dcfdc) — 3 additions and 2 deletions across 1 file. Files touched — `skills/frontend-ui-engineering/SKILL.md`.

- [2026-12-29 · b61c5e0](https://github.com/addyosmani/agent-skills/commit/b61c5e0575aeaffcb9b9cd57ae58d7d57ab3e295) — 15 additions and 15 deletions across 1 file. Files touched — `scripts/floor-guard-reference-test.js`.

## Best practices
- **New product feature:** Clarify scope and acceptance criteria with `/spec`; review and approve the `/plan` output before running `/build`.
- **Small, urgent fix:** Instead of running the entire lifecycle, pick `/test` and `/review` based on change risk without skipping team-mandated steps.
- **Security-impacting change:** If authentication, user input, or external integrations are involved, engage the security skill/persona and verify findings with real tests.
- **Enterprise setup:** Consider plugin/full-repo installation instead of copying individual skills, and verify that required `references/` files are accessible.
- **Team standard:** Pilot in a test repo first; check that the TDD approach and checklists do not clash with your existing CI/review policy.

**Worked example.** Track one acceptance condition through planning, implementation and review. If scope diverges, designate the authoritative document. Give the reviewer only the change and original condition to test whether the result stands alone.

Related source — [agents/code-reviewer.md](https://github.com/addyosmani/agent-skills/blob/abeb209c43eb9fff62ab078d48c16d8d11d6257c/agents/code-reviewer.md).

**Scope.** We inspected [README.md](https://github.com/addyosmani/agent-skills/blob/abeb209c43eb9fff62ab078d48c16d8d11d6257c/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CONTRIBUTING.md](https://github.com/addyosmani/agent-skills/blob/abeb209c43eb9fff62ab078d48c16d8d11d6257c/CONTRIBUTING.md).

## Alternatives

- **[101-percent-of-astra-6.3](https://star-signal.winternai.workers.dev/en/repos/101-percent-of-astra-6.3/)** — 16 Codex skills and a separate Astra profile.
- **[ECC](https://star-signal.winternai.workers.dev/en/repos/ECC/)** — Configure agent skills, session memory and security checks together.
- **[superpowers](https://star-signal.winternai.workers.dev/en/repos/superpowers/)** — For teams that want to clarify requirements, write tests first and implement a plan in stages with a coding agent.
- **[aegis](https://star-signal.winternai.workers.dev/en/repos/aegis/)** — method pack that gives coding agents architectural awareness and evidence-based "done" discipline.
- **[skills](https://star-signal.winternai.workers.dev/en/repos/skills/)** — small, adaptable agent skills for engineering and workflows.
- **[tstack](https://star-signal.winternai.workers.dev/en/repos/tstack/)** — Agent skills Theo Browne uses daily: PR creation, multi-model review, and autonomous merge.

## Verdict summary
- ✅ **Use:** If you want to standardize testing, security, review, and shipping steps in agent-assisted development—pilot it, tailor it to your team, and pin to a release.
- ❌ **Skip:** If you want a lightweight, minimal-intervention workflow or plan to replace real tests and reviews with agent instructions.
