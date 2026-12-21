# skills — small, adaptable agent skills for engineering and workflows

**Repo:** https://github.com/mattpocock/skills · **Type:** Agent Skills (Markdown instructions; repo language Shell) · **License:** MIT

## What does it do?
A collection of coding-agent skills curated from Matt Pocock's personal workflows. It uses skill files to guide tasks such as clarifying requirements via Q&A (grilling), building a project glossary, TDD, debugging, code review, issue/PR workflows, and agent-facing documentation. After installation, a setup flow configures the issue tracker and documentation paths per repo; the skills are designed to be small and editable by teams.

## Use cases
- Clarifying an ambiguous request with detailed questions before implementation
- Turning a user story into a spec, then into small, ordered tickets
- Test-driven development and debugging loops
- PRs, code reviews, codebase design, and architectural improvements
- Documenting project terms and decisions in `GLOSSARY.md`/ADRs
- Handoffs, retrospectives, teaching, and other general workflows

## Pros
- The **grilling** approach tries to surface requirement ambiguities before any code is written
- Skills are small and composable; they don't force an entire development methodology on you
- Separates user-invoked commands from skills the model can invoke automatically
- Documents installation for Claude Code, Codex, Copilot, Gemini CLI, and other agents via `npx skills`
- MIT license and Markdown format make skills easy to inspect, customize, and version-control
- Repo was also updated on **October 27, 2026**, signaling widespread adoption and active development

## Cons
- **Opinionated workflow:** `/grill-me` and `/grill-with-docs` encourage thorough Q&A sessions, which can slow down small or well-defined tasks
- Setup asks for an issue tracker, triage labels, and a docs layout; getting full value may require per-project configuration
- Some skills describe actions with external side effects such as creating/updating issue tracker tickets or writing files; permissions and approvals should be constrained separately
- A subset of the 38 `SKILL.md` files live under `in-progress` or `misc`; don't assume all of them are production-grade or equally maintained
- Plugin-based installs can auto-update, whereas files copied via `skills.sh` must be updated manually; installing both methods for the same agent can duplicate skills
- Skill prompts don't replace tests or CI; how reliably a model follows instructions varies

## Repo health
- **Live (2026-12-03):** Stars: **338,163** · Forks: **28,518** · Open issues/PRs: **260** · Last push: 2026-12-03 · Latest release: **v1.3.2** (2026-10-29)
- Last commit: **October 27, 2026** · Stars: **304,767** · Open issues: **201** · Latest release: **v1.3.1 (October 4, 2026)**
- Assessment: **Very active and widely used**, though fast-moving; issue count is high and skill maturity varies by category. Pick the skills you need individually and pin to a release.

## Best practices
- **Ambiguous product idea:** Clarify goals and decisions with `/grill-me` first; for technical changes, review the glossary/ADR output with `/grill-with-docs`.
- **Small bug fix:** Invoke the relevant debugging/TDD skill directly rather than running the full grilling flow by default, and define clear task boundaries.
- **Ticket/PR automation:** Configure the right tracker and project fields during setup, and confirm ticket contents and targets before the agent writes to external systems.
- **Team setup:** Select reviewed skills individually rather than bulk-installing `in-progress` and `misc` skills, and version-control your changes in the project.
- **Multiple skill packs:** If using alongside `addyosmani/agent-skills` or Superpowers, don't enable both primary routers at once—overlapping `/plan` or `/tdd` commands may collide with different processes.

## Alternatives
- **addyosmani/agent-skills** — if you want a broader, phased lifecycle framework covering security, performance, CI/CD, and releases.
- **Superpowers (obra)** — if you want a stricter, longer, autonomous coding workflow.
- **In-house team skills** — if you want to standardize mandatory organizational processes rather than personal workflows.

## Verdict summary
- ✅ **Use:** If you want to bring requirement clarification and TDD habits into your agent workflow and tailor the skills to your team.
- ❌ **Skip:** If you don't want an extensive interview on every task, expect zero configuration, or treat skill instructions as a guarantee of reliable results.
