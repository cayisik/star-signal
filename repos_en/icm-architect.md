# icm-architect — An agent skill that turns any process, idea, or problem into an ICM workspace where folder structure is agent architecture

**Repo:** https://github.com/RinDig/icm-architect · **Language:** Python · **License:** MIT

## What does it do?
An Agent Skills (`SKILL.md`) skill that applies ICM (Interpretable Context Methodology): instead of code-based multi-agent orchestration it uses numbered folders (sequencing), folder hierarchy (context scoping), and plain markdown files (state). It has two modes — **Build** (extracts the structure already present in how you describe your work and scaffolds the smallest workspace that carries it) and **Restructure** (classifies every file in an existing folder/repo/vault, proposes a migration map for approval, then migrates). The output is vendor-independent plain folders and markdown with `AGENTS.md` as the entry file; every step ends at a `CONTEXT.md` contract and a check that writes `pass`/`fail`, and every result is validated with the "walk test".

## Use cases
- Turning recurring agent workflows (writing, research, reports, video scripts) into a Pipeline or Umbrella form.
- Converting a messy Obsidian vault, note/transcript/document archive into a Record library or Knowledge bundle.
- Giving an existing repo a map agents can understand (System map / Context map).
- Turning transcripts and research into a knowledge bundle where every quote is checked against its source.
- Setting up an agent entry point for "what would this change hit?" questions on a codebase.
- Using it in any client that reads `SKILL.md`: Codex, Gemini CLI, Claude Code, Hermes, Cursor, Copilot and others.

## Pros
- **Truly vendor-independent:** No executable code in the workspace; only folders and markdown. Any model/agent can read the folder.
- **Human-readable:** Numbers carry order, folders carry scope, files carry state; a person can open any folder and see what state the system is in.
- **Measured size:** `SKILL.md` is 122 lines; references are read only when needed; 10 invariants and 5 forms are defined.
- **Enforces discipline:** Every step ends at a check; standard-library Python scripts copied into `_tools/` check links, quotes, and indexes.
- **MIT and lightweight:** ~90 KB repo; zero runtime dependencies, easy to fork/customise.
- **Clear methodology:** Backed by arXiv:2603.16021 (Van Clief & McDermott) and a community (Clief Notes).

## Cons
- **Single maintainer, stalled:** Repo opened 18 July 2026; one contributor (`RinDig`), 13 commits. Last commit/push 24 October 2026; no new commits for two months, 30 open PRs queued.
- **Issues go unanswered:** All 13 open issues are unanswered; concrete bugs such as `links.py` reading Markdown outside ROOT through symlinks (two security notes) and silently exiting 0 on bad arguments were filed in December 2026 with no fix.
- **No releases:** No releases or tags at all; version tracking requires reading commit history.
- **New methodology:** ICM and its 10 invariants have a learning curve; applied without discipline it can turn into folder clutter.
- **Skill quality depends on the model:** How well the "walk test" and checks are applied depends on the capability of the agent/model running the skill.
- **File-based work only:** Not a runnable solution for API calls, real-time data, or long human-approval processes — it is a template.

## Repo health
- **Data as of 2026-12-23:** Stars: **14,788** · Forks: **1,231** · Open issues/PRs: **43** (13 issues + 30 PRs) · Last commit: **2026-10-24** · Latest release: **none** (no releases/tags) · Last push: 2026-10-24 · Archived: no
- Assessment (2026-12-23): **stale** — despite 14.8k stars and issues/PRs still arriving in December 2026, there have been no commits since 24 October 2026 and 30 PRs wait unanswered; a single maintainer is not keeping up with the load.

## Best practices
- **Scenario:** Recurring content production (weekly newsletter, video script, lecture notes) → **How to use:** Copy the skill into `~/.agents/skills/icm-architect/` (the folder name must stay `icm-architect`) and tell the agent "ICM this: my weekly newsletter works like this…"; let Build mode choose the Pipeline form; per invariant 5 keep stable pieces (voice, templates) in `factory/` and per-run outputs in `product/`.
- **Scenario:** A messy vault/folder → **How to use:** Commit or back up first; in Restructure mode do not let it apply the migration map (catalog/contract/factory/product/dead classification) without approving it. Known limitation: the PR requesting path/hash identity preservation in Restructure (#54) is not merged yet.
- **Scenario:** A trustworthy bundle from research/transcripts → **How to use:** Choose the Knowledge bundle form; use `scripts/quotes.py` to check every quote against its source; state clearly under each stage's `## Check` whether a person, a script, or a model does the check.
- **Scenario:** Building a repo map → **How to use:** Set up the System map form with an `AGENTS.md` entry; check links/indexes with `scripts/links.py` and `scripts/index.py`. Watch for known bugs when running these scripts: make the root path your own project folder only (reading outside through symlinks was reported) and verify output manually (silent `0 files` on bad arguments).
- **Scenario:** Company standard → **How to use:** Pin the repo to a commit on `main` and own maintenance in your fork; track changes with your own release tags (no upstream tags), and keep the `AGENTS.md` entry under 60 lines.
- **Scenario:** Client installation → **How to use:** Use `~/.agents/skills/` for Codex/Gemini, `~/.claude/skills/` for Claude Code, and `skills.external_dirs` for Hermes; in the Claude app zip the folder itself as the zip root and upload it under Customize → Skills.

## Alternatives
- **Hand-written `AGENTS.md` + folder layout** — when the process is already simple and one-off, no skill needed.
- **LangGraph / CrewAI / AutoGen** — when real code-based orchestration, parallel execution, and programmatic state management between steps are required.
- **Skill collections like Superpowers / Aegis** — when you want ready-made development workflows rather than designing a workspace from scratch.
- **Obsidian + Dataview/templates** — when you only need to tidy up personal notes and not ICM's agent-oriented discipline.
- **Your own fork** — when you do not want to depend on upstream because of fast-moving script bugs and the PR backlog.

## Verdict summary
- ✅ **Use:** When you want to move recurring agent work into a folder+markdown-based, vendor-independent, human-readable structure; when different agents/models will share the same workspace; when producing controlled knowledge bundles from research/transcripts; when you want a lightweight MIT starting point.
- ❌ **Skip:** If you expect active development, quick bug fixes, or enterprise SLA (single maintainer, no commits for 2 months, 30 PRs pending); if you need code-based parallel orchestration; if the known symlink and silent-failure bugs in `links.py`/`viz.py` are critical for you (don't rely on it without forking); if your process is one-off and simple.
