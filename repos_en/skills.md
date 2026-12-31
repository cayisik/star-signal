# skills — small, adaptable agent skills for engineering and workflows

**Repo:** https://github.com/mattpocock/skills · **Type:** Agent Skills (Markdown instructions; repo language Shell) · **License:** MIT

## What does it do?
A collection of coding-agent skills curated from Matt Pocock's personal workflows. It uses skill files to guide tasks such as clarifying requirements via Q&A (grilling), building a project glossary, TDD, debugging, code review, issue/PR workflows, and agent-facing documentation. After installation, a setup flow configures the issue tracker and documentation paths per repo; the skills are designed to be small and editable by teams.

**Setup.** See [package.json](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/package.json) for the declared environment. Package scripts include `check-plugin-version` and `check-frontmatter`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 244 files in the [inspected Git tree](https://github.com/mattpocock/skills/tree/558baad362af1352fb24c7998d758ba15ed8d581), 10 sit at the root. Leading directories by file count include `skills/` (119), `.changeset/` (56) and `docs/` (29). The most frequent extensions under `skills/` account for 77 `.md`, 38 `.yaml` and 3 `.sh` files. There are 4 GitHub Actions definitions. See [.github/workflows/check.yml](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/.github/workflows/check.yml) and [.github/workflows/release.yml](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/.github/workflows/release.yml) for triggers and runner environments.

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
- **Data as of 2026-12-22:** Stars: **354,852** · Forks: **30,043** · Open issues/PRs: **233** · Last commit: **2026-12-19** · Latest release: **v1.3.2** (2026-10-29) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-19 and last push 2026-12-21; latest release v1.3.2 (2026-10-29), but heavy traffic continues with 354,852 stars and 233 open issues/PRs.

**Development history.** The [30 commits examined on the default branch](https://github.com/mattpocock/skills/commits/558baad362af1352fb24c7998d758ba15ed8d581/) span 14 distinct dates from 2026-12-09 through 2026-12-28. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-28 · 558baad](https://github.com/mattpocock/skills/commit/558baad362af1352fb24c7998d758ba15ed8d581) — 4 additions and 4 deletions across 4 files. The largest line changes were in `docs/engineering/codebase-design.md` and `docs/engineering/domain-modeling.md`.

- [2026-12-27 · a4351dd](https://github.com/mattpocock/skills/commit/a4351dd7ce7ab86cc94a183efb05abaccbae2470) — 8 additions and 3 deletions across 4 files. The largest line changes were in `.changeset/implement-tdd-before-behaviour.md` and `docs/engineering/implement.md`.

- [2026-12-27 · 7abba51](https://github.com/mattpocock/skills/commit/7abba51febbd2ba636a1b9198192ab673f650af2) — 6 additions and 1 deletions across 2 files. Files touched — `.changeset/ica-mermaid-strict.md` and `skills/engineering/improve-codebase-architecture/HTML-REPORT.md`.

## Best practices
- **Ambiguous product idea:** Clarify goals and decisions with `/grill-me` first; for technical changes, review the glossary/ADR output with `/grill-with-docs`.
- **Small bug fix:** Invoke the relevant debugging/TDD skill directly rather than running the full grilling flow by default, and define clear task boundaries.
- **Ticket/PR automation:** Configure the right tracker and project fields during setup, and confirm ticket contents and targets before the agent writes to external systems.
- **Team setup:** Select reviewed skills individually rather than bulk-installing `in-progress` and `misc` skills, and version-control your changes in the project.
- **Multiple skill packs:** If using alongside `addyosmani/agent-skills` or Superpowers, don't enable both primary routers at once—overlapping `/plan` or `/tdd` commands may collide with different processes.

**Worked example.** Describe a bug using reproduction, observed behavior and expectation. See whether the selected skill produces an independent test. Reconsider extra documentation if the test exposing the issue never improves.

Related source — [SCOPE.md](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/SCOPE.md).

## Alternatives

- **[agent-skills](https://star-signal.winternai.workers.dev/en/repos/agent-skills/)** — software lifecycle skills for AI coding agents.
- **[tstack](https://star-signal.winternai.workers.dev/en/repos/tstack/)** — Agent skills Theo Browne uses daily: PR creation, multi-model review, and autonomous merge.
- **[superpowers](https://star-signal.winternai.workers.dev/en/repos/superpowers/)** — For teams that want to clarify requirements, write tests first and implement a plan in stages with a coding agent.

## Verdict summary
- ✅ **Use:** If you want to bring requirement clarification and TDD habits into your agent workflow and tailor the skills to your team.
- ❌ **Skip:** If you don't want an extensive interview on every task, expect zero configuration, or treat skill instructions as a guarantee of reliable results.
