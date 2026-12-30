# Project Blueprint — An agent skill for documenting scope and delivery before coding

**Repo:** https://github.com/ZeeMaicee/project-blueprint · **Language:** Perl · **License:** MIT

## What does it do?
Project Blueprint is a skill that has an agent plan a project through questions before code is written. It prepares scope, requirements, architecture, test and delivery documents in four stages. It asks for approval at each stage. It can include existing code and design without deleting them.

Work passes four approval stops. The first sets limits, the second covers needs and architecture, the third quality and delivery, and the last contains work for an agent. A stop may ask up to five clear questions. Waiting for approval makes it harder to spread one misunderstanding through many files.

Documents remain useful during building. A request outside the plan becomes a change record, while missing work becomes another task. It asks for security checks before release and a restore trial afterward. These are checklists; they do not mean the trial was done for you.

The main rule is to write before coding, but every idea does not need equal detail. Documents may take longer than a two-hour repair. In a project several people will keep for months, written reasons are worth more. Choose a mode by how many days a misunderstanding could cost, not by file count.

## Use cases
- Write the first scope of a new product.
- Introduce an old project to an agent.
- Connect design decisions to documents.
- Divide large work into ordered tasks.
- Agree in writing with a customer on what will not be built.
- Hand unfinished work to another agent in order.
- Plan a new section without breaking existing design.

## Pros
- **Progress needs approval:** business, architecture, quality and execution documents are reviewed separately.
- **Guesses are marked:** `[ASSUMPTION]` and `[NEEDS CLARIFICATION]` reveal uncertainty.
- **Scripts check it:** `validate-docs.sh` looks for blanks and conflicts between documents.
- **Existing files are kept:** scaffolding does not overwrite them by default.
- **It has three sizes:** Full, Lean and a custom selection avoid the whole set of documents for small work.
- **Design sources stay:** a Figma link or brand guide becomes the main interface source instead of being redrawn.
- **Tasks can be traced:** each has a number, linked need and file path, making it easier to see why code was added.
- **Setup can be checked:** `doctor.sh` checks the skill or generated project and should end with `Result: OK`.

## Cons
- **There is a lot of paperwork:** full mode makes 14 project documents and a 21-document agent pack.
- **It may fill agent context:** reading everything for each task raises cost.
- **Documents do not mean correct code:** a completed security list does not prove a system is safe.
- **It needs upkeep:** if code changes but documents do not, the next agent follows an old decision.
- **Watch the Git advice:** the initial `git add -A` can include secret or unwanted files.
- **Approval can become tiring:** someone reading many long documents may accept an important mistake.
- **It needs Bash:** checks may not run directly on Windows, so test WSL or another Bash setup.
- **An agent may write its own proof:** a completed box without real test output is only a tidy promise.

## Repo health
- **Data as of 2026-12-30:** Stars: **137** · Forks: **16** · Open issues/PRs: **2** · Last commit: [2026-12-26](https://github.com/ZeeMaicee/project-blueprint/commit/4bf1d99297130ce349aa3412e739edf26985b0ea) · Latest release: [v1.11.0](https://github.com/ZeeMaicee/project-blueprint/releases/tag/v1.11.0) (2026-12-24) · Last push: 2026-12-26 · Archived: no · [GitHub](https://github.com/ZeeMaicee/project-blueprint)
- Assessment (2026-12-30): **active** — v1.11.0 is available, last changed on December 26, 2026. The documentation was reviewed; no sample project was made.

## Best practices
- **Scenario:** Small product → **How to use:** Choose Lean and leave out needless documents with a reason.
- **Scenario:** Old project → **How to use:** Record test and build results first, then scaffold on a separate branch.
- **Scenario:** First commit → **How to use:** Check created files and add them by name instead of using `git add -A`.
- **Scenario:** First talk → **How to use:** Write the user, one problem and three things you will not build. Do not choose architecture while limits are blank.
- **Scenario:** Approval → **How to use:** Read lines marked as assumptions, not only the summary. Fix them before tasks are created.
- **Scenario:** Small trial → **How to use:** Choose one feature lasting a week. Time documents separately from code and tests to see whether the method helps you.
- **Scenario:** Handoff → **How to use:** Give a new agent the document index and project memory first, then ask it to explain the next task in its own words.
- **Scenario:** Changes → **How to use:** Do not send a new request straight into code. Record which screen, data and test it affects.
- **Scenario:** Release → **How to use:** Restore a backup in a separate place. A checked box does not show that a damaged backup opens.
- **Scenario:** Matching code and documents → **How to use:** Compare them after each phase. Add tasks for missing parts, but do not break working behavior merely because a page differs; ask which side is right.
- **Scenario:** Only needed pages → **How to use:** For one screen, give the related product, data and interface parts. Loading all 21 agent documents into every chat costs money and attention.
- **Scenario:** New person → **How to use:** Give the document index to someone unfamiliar and ask for the purpose in ten minutes. If they cannot explain it, shorten the opening instead of adding pages.

## Alternatives
- **spec-kit** — If you want a more common agent flow for specification, plan and tasks.
- **OpenSpec** — If you will manage changes to an existing project with small documents.
- **ADR** — If you only need reasons for major architecture decisions.
- **BMAD Method** — If you want separate agent roles for product, architecture and development.
- **Task Master** — If splitting a ready product document into tracked tasks is enough.

## Verdict summary
- ✅ **Use:** If you want approved documents to guide scope and agent tasks over several weeks.
- ❌ **Skip:** If you are making a small fix or nobody will read and update the documents.
