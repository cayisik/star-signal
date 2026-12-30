# tstack — Agent skills Theo Browne uses daily: PR creation, multi-model review, and autonomous merge

**Repo:** https://github.com/t3dotgg/tstack · **Language:** Python (helper script) + Markdown skills · **License:** MIT

## What does it do?
A set of agent skills built for Claude Code and Codex that manages the PR lifecycle end-to-end. `full-send` verifies a change, runs review, opens a PR, waits for CI, and **merges without a human**; `full-stop` does the same but stops at merge. `council` gathers reviews from models across three different providers and loops until they agree; `sol-loop` runs iterative review with GPT Sol; while `file-pr`, `takeover`, `babysit-pr`, `modernize`, and `leaving-pr-comments` handle opening PRs, taking over someone else's PR, waiting on CI/review bots, rebasing stale PRs, and formatting comments. Uses T3 Code features when available and falls back to local tools otherwise.

**Repository layout.** Of 17 files in the [inspected Git tree](https://github.com/t3dotgg/tstack/tree/b4260d887cf22bd26617cdf86847138577d46414), 2 sit at the root. Leading directories by file count include `skills/` (15). The most frequent extensions under `skills/` account for 10 `.md` and 4 `.yaml` files.

## Use cases
- Taking small/medium changes all the way to PR and auto-merging (when used carefully).
- Getting independent reviews from multiple models (`council`/`sol-loop`) and resolving disagreements.
- Taking over and finishing an incomplete PR left by another person or agent.
- Rebasing stale PRs and deciding whether they are still needed.
- Filtering real findings out of CI and review bot noise.
- Consistently formatting agent-authored PR comments.

## Pros
- **Real-world workflow:** skills the author uses daily; the "open PR → wait for CI → address comments → merge" chain is modularized so skills can invoke one another.
- **Multi-model review:** `council` gets independent opinions from three providers and loops until consensus; `sol-loop` is practical with a single model.
- **Takeover etiquette:** `takeover` preserves attribution on someone else's PR; `modernize` re-evaluates stale PRs.
- **Simple setup:** `git clone` + `cp -R skills/* ~/.claude/skills/` (`~/.codex/skills/` for Codex); MIT licensed.
- **T3 Code integration:** uses `delegate_task` for multi-model delegation when present, falling back to local tools otherwise.
- **Small and readable:** 53-line README, 5 commits; easy to understand how it behaves.

## Cons
- **Autonomous merge risk:** `full-send` merges without human approval; misjudgment or missed verification can go straight to main. Never use in production without protected branches, required CI, and a human gate.
- **Tiny project:** 5 commits, 1 contributor, no releases; 7 open issues and 7 open PRs piled up, last commit October 28, 2026. Long-term maintenance is uncertain.
- **No tests:** skills are prompts/markdown; behavior quality depends on the model and harness, with no regression tests.
- **Dependencies:** `gh` authentication, `python3` (`babysit-pr`), subagents/keys across different providers for `council`/`sol-loop`; setup is clunkier without T3 Code.
- **Opinionated and narrow:** tailored to Theo's workflow; requires adaptation if your team's rules, commit style, or review policies differ.
- **Cost:** multi-model `council` and iterative review loops increase token spend; even small changes can invoke three models.
- **Security:** skills open PRs, post comments, and merge on your behalf; combined with a malicious prompt or PR, this creates a privilege abuse risk.

## Repo health
- **Data as of 2026-12-22:** Stars: **5,361** · Forks: **437** · Open issues/PRs: **30** · Last commit: **2026-12-14** · Latest release: **none** · Last push: 2026-12-14 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and last push 2026-12-14; after the late-October lull, commits returned in December, but there is still no GitHub release.

**Development history.** The [11 commits examined on the default branch](https://github.com/t3dotgg/tstack/commits/b4260d887cf22bd26617cdf86847138577d46414/) span 10 distinct dates from 2026-10-24 through 2026-12-14. Of these, 0 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

## Best practices
- **Scenario:** Autonomous merge → **How to use:** Use only on low-risk, well-tested repos alongside protected branches, required CI, `CODEOWNERS`, and at least one human approval. Never run `full-send` directly on main.
- **Scenario:** Multi-model review → **How to use:** Configure the three providers for `council` in `CLAUDE.md`/`AGENTS.md`; specify which models handle which tasks; watch costs and fall back to `sol-loop` for small changes.
- **Scenario:** Installation → **How to use:** After `gh auth login`, run `cp -R tstack/skills/* ~/.claude/skills/` (`~/.codex/skills/` for Codex); install dependent skills together (`full-send` → `sol-loop`/`file-pr`/`babysit-pr`).
- **Scenario:** Takeover → **How to use:** Preserve PR context and original author attribution before running `takeover`; rebase stale PRs with `modernize` and close them if no longer needed.
- **Scenario:** Security → **How to use:** Scope down the agent's PR/merge permissions (bot account, limited repos); limit secret-leak risk in comments via `leaving-pr-comments`; never merge without human approval.

**Worked example.** Add a change after review. Check which revision was reviewed and confirm that tests and human approval cover the latest change.

Related source — [skills/file-pr/SKILL.md](https://github.com/t3dotgg/tstack/blob/b4260d887cf22bd26617cdf86847138577d46414/skills/file-pr/SKILL.md).

## Alternatives
- **Built-in Claude Code / Codex PR capabilities** — official and safer, though less autonomous.
- **GitHub Copilot coding agent** — issue→PR automation hosted on its own infrastructure.
- **Cursor background agents** — background execution without this PR workflow or `council`.
- **OpenHands / SWE-agent** — agent execution frameworks; PR lifecycle skills are separate.
- **Danger / GitHub Actions** — deterministic PR checks without relying on an agent.
- **Custom in-house skills** — exact fit for your team's rules, with maintenance on you.

## Verdict summary
- ✅ **Use:** If you want PR automation with Claude Code/Codex, like the multi-model review concept, plan to use it in low-risk repos with protected branches and a human gate, and intend to adapt the skills as a starting point.
- ❌ **Skip:** If you would leave autonomous merge unsupervised in production, require enterprise approval/audit trails, lack multi-provider keys, are looking for an actively maintained project (5 commits, no updates for 8 days), or require test/regression guarantees.
