# superpowers — a skill/plugin framework that teaches coding agents a disciplined software development methodology from brainstorming through TDD to subagent-driven implementation

**Repo:** https://github.com/obra/superpowers · **Language:** Shell (Markdown skills + Shell/JS hooks) · **License:** MIT

## What does it do?

Superpowers is a set of composable skills and bootstrap instructions that push a coding agent (Claude Code, Codex, Cursor, OpenCode, Gemini CLI and 15+ harnesses) away from "start coding immediately" toward first asking about intent, producing a design, writing a plan, implementing test-first in an isolated worktree, and reviewing via subagents. Skills trigger automatically; before acting the agent checks for a relevant skill. It is not a single product but a portable development methodology (brainstorming → writing-plans → worktree → subagent-driven-development → TDD → code review → finishing a branch).

## Use cases

- Multi-step feature development with agents such as Claude Code, Codex, Cursor, OpenCode, Pi, Antigravity.
- Standardizing "how the agent should work" across a team (plan, TDD, review made mandatory).
- Keeping plan adherence and verifiable "done" claims in long, hours-long autonomous tasks.
- Fanning subagents out across parallel tasks (`dispatching-parallel-agents`, `subagent-driven-development`).
- Writing and testing new skills (`writing-skills`, Quorum eval harness).
- Diagnosing misbehaving agent sessions with evidence (`diagnosing-superpowers`).

## Pros

- Very broad harness support and installation via official marketplaces (Claude, Codex, Grok); one repo, the same skills.
- MIT-licensed and mature with 30 contributors; regular releases (v7.1.0, December 2026) and a roughly weekly push rhythm.
- Enforces practical habits (TDD, root-cause debugging, YAGNI/DRY, evidence-based verification) through concrete SKILL.md files.
- Skills are written platform-neutrally; contribution rules and templates are clear, eval infrastructure (superpowers-evals) kept separate.
- Includes transparency measures such as post-session diagnosis and default opt-out telemetry (`SUPERPOWERS_DISABLE_TELEMETRY`).

## Cons

- Slows the agent down with process: brainstorming and planning add token and time cost even on small tasks; the community discusses "dropped velocity" and a benchmark claiming it "decreases performance on the strongest models."
- Skills are mandatory (not suggestions), so they can misfire; the existence of a dedicated `diagnosing-superpowers` skill suggests this happens often.
- 174 open issues + 70 open PRs backed up; new skill contributions are generally not accepted and agent-written fix PRs are rejected (narrow contribution lane).
- Features such as the visual brainstorming companion fetch a logo (with version info) from the vendor's site by default; can be disabled, but needs configuration in enterprise environments.
- Separate installation per harness with some harness limits (e.g. no post-compaction hook in Hermes).
- README and docs are heavy Markdown; GitHub language stats say "Shell" while the real payload is prompt/skill text entering the agent's context.

## Repo health

- **Data as of 2026-12-23:** Stars: **342,512** · Forks: **30,341** · Open issues/PRs: **244** (174 issues + 70 PRs) · Last commit: **2026-12-12** · Latest release: **v7.1.0** (2026-12-12) · Last push: 2026-12-18 · Archived: no
- Assessment (2026-12-23): **active** — latest release 2026-12-12, last push 2026-12-18, last commit December 2026; a fast, regular release cadence has held since October 2025.

## Best practices

- **Scenario:** You want to add a disciplined, repeatable SDLC to your existing agent → **How to use:** Install from the official marketplace for your harness, then verify in a simple trial ("make a React todo list") that `brainstorming` auto-triggers.
- **Scenario:** Avoid token waste on tiny quick fixes → **How to use:** Use the v7.1.0 tuning ("fewer questions, quicker small fixes"); skip design docs for trivial work and keep only the TDD + review chain.
- **Scenario:** Large, multi-file feature → **How to use:** Follow `writing-plans` → `using-git-worktrees` → `subagent-driven-development`; request a spec + quality review after each task subagent.
- **Scenario:** Recurring failures / broken sessions → **How to use:** Ask the agent to "figure out what went wrong with superpowers in this session" to get an evidence-backed `diagnosing-superpowers` report; fix via `writing-skills` and evals, not ad hoc edits.
- **Scenario:** Writing your own skill → **How to use:** Follow the `writing-skills` guide, add behavioral tests with `superpowers-evals`, and prepare the PR to work across all supported agents, not just one harness.
- **Scenario:** Enterprise / privacy-sensitive environment → **How to use:** Set `SUPERPOWERS_DISABLE_TELEMETRY=true` (or existing Claude opt-outs) and pin the version.

## Alternatives

- **[101-percent-of-astra-6.3](https://star-signal.winternai.workers.dev/en/repos/101-percent-of-astra-6.3/)** — 16 Codex skills and a separate Astra profile.
- **[agent-skills](https://star-signal.winternai.workers.dev/en/repos/agent-skills/)** — software lifecycle skills for AI coding agents.
- **[ECC](https://star-signal.winternai.workers.dev/en/repos/ECC/)** — Configure agent skills, session memory and security checks together.
- **[aegis](https://star-signal.winternai.workers.dev/en/repos/aegis/)** — method pack that gives coding agents architectural awareness and evidence-based "done" discipline.
- **[skills](https://star-signal.winternai.workers.dev/en/repos/skills/)** — small, adaptable agent skills for engineering and workflows.

## Verdict summary

- ✅ **Use:** Multi-step feature work with agents, where TDD/plan/review discipline cuts error cost on hours-long work, when you use multiple harnesses and can absorb the token cost.
- ❌ **Skip:** Tiny single-file fixes and low token budgets, when you want speed with "strongest model + minimal process," in strict enterprise policies with no outbound telemetry requests (without configuration), or if you plan to contribute through new community skills.
