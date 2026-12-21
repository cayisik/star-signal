# agent-skills — software lifecycle skills for AI coding agents

**Repo:** https://github.com/addyosmani/agent-skills · **Language:** JavaScript · **License:** MIT

## What does it do?
agent-skills is a collection of 25 skills designed to guide coding agents step by step from idea to production. It structures the workflow across six phases: **Define → Plan → Build → Verify → Review → Ship**. For this flow, it provides nine slash commands, four specialist review agents, and shared checklists. The skills contain instructions and methodology; it is not a software product that runs agent-written code or guarantees correctness.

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
- **Live (2026-12-03):** Stars: **122,261** · Forks: **12,722** · Open issues/PRs: **102** · Last push: 2026-12-03 · Latest release: **0.6.19** (2026-12-03)
- Last commit: **October 13, 2026** · Stars: **111,076** · Open issues: **177** · Latest release: **0.6.13 (October 13, 2026)**
- Assessment: **Active and highly visible**, though the repo was created on February 15, 2026 and is evolving rapidly. It makes sense to pin to a fixed version within a team and evaluate it on your own codebase.

## Best practices
- **New product feature:** Clarify scope and acceptance criteria with `/spec`; review and approve the `/plan` output before running `/build`.
- **Small, urgent fix:** Instead of running the entire lifecycle, pick `/test` and `/review` based on change risk without skipping team-mandated steps.
- **Security-impacting change:** If authentication, user input, or external integrations are involved, engage the security skill/persona and verify findings with real tests.
- **Enterprise setup:** Consider plugin/full-repo installation instead of copying individual skills, and verify that required `references/` files are accessible.
- **Team standard:** Pilot in a test repo first; check that the TDD approach and checklists do not clash with your existing CI/review policy.

## Alternatives
- **Superpowers (obra)** — for more sequential and autonomous, reasoning-heavy development workflows; making both frameworks primary routers at the same time can cause command and process conflicts.
- **Matt Pocock skills** — for clarifying requirements via Q&A and a Claude Code-focused daily toolkit.
- **In-house team skill collection** — when narrower scope and strict alignment with local standards are desired.

## Verdict summary
- ✅ **Use:** If you want to standardize testing, security, review, and shipping steps in agent-assisted development—pilot it, tailor it to your team, and pin to a release.
- ❌ **Skip:** If you want a lightweight, minimal-intervention workflow or plan to replace real tests and reviews with agent instructions.
