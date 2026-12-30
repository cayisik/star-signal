# thinkrail — JetBrains' incubator-status agent-first IDE: the `pi` agent, living specs, and isolated workspaces

**Repo:** https://github.com/JetBrains/thinkrail · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
An agent-first IDE released by JetBrains as an incubator project. At its core is the `pi` coding agent (`@earendil-works/pi-coding-agent`); ThinkRail builds a rich UI around it, isolates work into separate workspaces, and provides the agent with persistent project knowledge via "living specs". Its roadmap includes extension support allowing the agent to generate its own tools based on how the user works.

**Setup.** See [package.json](https://github.com/JetBrains/thinkrail/blob/b4e666aede90871c673cd7bc0fd9453296a72ee0/package.json) for the declared environment. Package scripts include `build`, `dev`, `dev:server` and `dev:web`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 3620 files in the [inspected Git tree](https://github.com/JetBrains/thinkrail/tree/b4e666aede90871c673cd7bc0fd9453296a72ee0), 22 sit at the root. Leading directories by file count include `apps/` (1453), `packages/` (1223) and `e2e/` (329). The most frequent extensions under `apps/` account for 836 `.ts`, 398 `.tsx` and 76 `.png` files. 1191 source files match test naming patterns, including [e2e/host.spec.ts](https://github.com/JetBrains/thinkrail/blob/b4e666aede90871c673cd7bc0fd9453296a72ee0/e2e/host.spec.ts) and [e2e/chats.spec.ts](https://github.com/JetBrains/thinkrail/blob/b4e666aede90871c673cd7bc0fd9453296a72ee0/e2e/chats.spec.ts). This counts files, not test cases or coverage. There are 10 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/JetBrains/thinkrail/blob/b4e666aede90871c673cd7bc0fd9453296a72ee0/.github/workflows/ci.yml) and [.github/workflows/site.yml](https://github.com/JetBrains/thinkrail/blob/b4e666aede90871c673cd7bc0fd9453296a72ee0/.github/workflows/site.yml) for triggers and runner environments.

## Use cases
- Developers who want a full IDE experience while coding with an agent (completion, navigation, workspace management).
- Running agent tasks in parallel across isolated workspaces.
- Persisting project knowledge across agent sessions with "living specs".
- Standardizing agent behavior with reusable skills.
- Experimenting with agent-based development while staying in the JetBrains ecosystem.
- Consolidating team agent workflows onto a shared IDE surface.

## Pros
- **JetBrains backing:** engineering quality and long-term intent from an enterprise vendor; the `incubator` badge is transparent.
- **Real IDE:** agent panel + editor + navigation; a more cohesive experience than a terminal-only agent.
- **Isolated workspaces:** preventing parallel agent tasks from interfering with each other is the right architectural design.
- **Living specs concept:** a persistent, readable artifact for the agent to "learn" the project; more structured than CLAUDE.md.
- **Active releases:** 100+ releases, latest v0.3.1 (November 1, 2026); progressing at a weekly pace.
- Apache-2.0 license, readable TypeScript codebase.

## Cons
- **Very high issue load relative to stars:** **326 open issues** against 7,017 stars — typical for early-stage products, but shows support capacity is stretched.
- **Version 0.3.x:** APIs and UI may change; risky to place at the center of daily workflows.
- **Incubator status:** JetBrains incubator projects are occasionally discontinued or evolve into other products; no long-term guarantee.
- **Dependent on the `pi` agent:** agent-side capabilities and bugs largely depend on the upstream project.
- **No extension support yet:** on the roadmap; today, customization is limited to the skill/spec level.
- **IDE switching cost:** requires leaving behind VS Code/JetBrains habits and plugin setups.
- **Tech preview:** suitable for experimentation/research, not for production teams.

## Repo health
- **Data as of 2026-12-22:** Stars: **8,634** · Forks: **568** · Open issues/PRs: **239** · Last commit: **2026-12-21** · Latest release: **v0.5.0** (2026-11-27) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-21, latest release v0.5.0 2026-11-27; issue backlog is high with 239 open issues/PRs.

**Development history.** The [30 commits examined on the default branch](https://github.com/JetBrains/thinkrail/commits/b4e666aede90871c673cd7bc0fd9453296a72ee0/) span 12 distinct dates from 2026-12-11 through 2026-12-29. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-29 · b4e666a](https://github.com/JetBrains/thinkrail/commit/b4e666aede90871c673cd7bc0fd9453296a72ee0) — 1 additions and 1 deletions across 1 file. Files touched — `README.md`.

- [2026-12-29 · 1453c31](https://github.com/JetBrains/thinkrail/commit/1453c316af976d8c2668cd32f85e8e3e7cd68f89) — 286 additions and 142 deletions across 25 files. The largest line changes were in `bun-compatibility.md` and `.agents/skills/upgrading-core-dependencies/playbooks/bun.md`.

## Best practices
- **Scenario:** First trial → **How to use:** Install alongside your current IDE without abandoning it; use on a single side project for 1–2 weeks and compare agent workflows.
- **Scenario:** Team decision → **How to use:** Document the incubator status and issue queue in writing; do not make it the primary tool for critical projects.
- **Scenario:** Living specs → **How to use:** Version-control specs inside the repo, and review agent-generated spec changes like a PR.
- **Scenario:** Isolated workspaces → **How to use:** Start every agent task in a separate workspace and merge deliberately; do not rely on auto-merge.
- **Scenario:** Version tracking → **How to use:** Pin a fixed version and follow the changelog; do not expect backward compatibility in 0.x.

**Worked example.** Change one boundary value. Find it in the living specification, test and implementation. Resolve competing interpretations in separate workspaces before merging.

Related source — [architecture.md](https://github.com/JetBrains/thinkrail/blob/b4e666aede90871c673cd7bc0fd9453296a72ee0/architecture.md).

## Alternatives
- **Cursor / Windsurf** — mature agent-IDE experience; commercial, not JetBrains.
- **VS Code + Copilot / Continue** — adding agents while preserving existing habits.
- **Zed** — performance-focused editor with growing agent support.
- **Claude Code / Codex CLI** — terminal-based agents; no IDE layer, lighter weight.
- **JetBrains AI Assistant / Junie** — official agent plugin inside the same IDE; does not require switching to ThinkRail.

## Verdict summary
- ✅ **Use:** You want to try an agent-first IDE experience early, stay within the JetBrains ecosystem, and explore the living specs approach; or you're experimenting on a side project.
- ❌ **Skip:** You plan to put it at the center of critical production workflows; you require maturity, SLAs, and a low issue count; or you can't accept the risk of incubator projects being discontinued.
