# Project Blueprint — An agent skill for documenting scope and delivery before coding

**Repo:** https://github.com/ZeeMaicee/project-blueprint · **Language:** Perl · **License:** MIT

## What does it do?
Project Blueprint is a skill that has an agent plan a project through questions before code is written. It prepares scope, requirements, architecture, test and delivery documents in four stages. It asks for approval at each stage. It can include existing code and design without deleting them.

## Use cases
- Write the first scope of a new product.
- Introduce an old project to an agent.
- Connect design decisions to documents.
- Divide large work into ordered tasks.

## Pros
- **Progress needs approval:** business, architecture, quality and execution documents are reviewed separately.
- **Guesses are marked:** `[ASSUMPTION]` and `[NEEDS CLARIFICATION]` reveal uncertainty.
- **Scripts check it:** `validate-docs.sh` looks for blanks and conflicts between documents.
- **Existing files are kept:** scaffolding does not overwrite them by default.

## Cons
- **There is a lot of paperwork:** full mode makes 14 project documents and a 21-document agent pack.
- **It may fill agent context:** reading everything for each task raises cost.
- **Documents do not mean correct code:** a completed security list does not prove a system is safe.
- **It needs upkeep:** if code changes but documents do not, the next agent follows an old decision.
- **Watch the Git advice:** the initial `git add -A` can include secret or unwanted files.

## Repo health
- **Data as of 2026-12-30:** Stars: **137** · Forks: **16** · Open issues/PRs: **2** · Last commit: [2026-12-26](https://github.com/ZeeMaicee/project-blueprint/commit/4bf1d99297130ce349aa3412e739edf26985b0ea) · Latest release: [v1.11.0](https://github.com/ZeeMaicee/project-blueprint/releases/tag/v1.11.0) (2026-12-24) · Last push: 2026-12-26 · Archived: no · [GitHub](https://github.com/ZeeMaicee/project-blueprint)
- Assessment (2026-12-30): **active** — v1.11.0 is available, last changed on December 26, 2026. The documentation was reviewed; no sample project was made.

## Best practices
- **Scenario:** Small product → **How to use:** Choose Lean and leave out needless documents with a reason.
- **Scenario:** Old project → **How to use:** Record test and build results first, then scaffold on a separate branch.
- **Scenario:** First commit → **How to use:** Check created files and add them by name instead of using `git add -A`.

## Alternatives
- **spec-kit** — If you want a more common agent flow for specification, plan and tasks.
- **OpenSpec** — If you will manage changes to an existing project with small documents.
- **ADR** — If you only need reasons for major architecture decisions.

## Verdict summary
- ✅ **Use:** If you want approved documents to guide scope and agent tasks over several weeks.
- ❌ **Skip:** If you are making a small fix or nobody will read and update the documents.
