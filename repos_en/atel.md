# atel — Project-local SQLite logs for coding agents

**Repo:** https://github.com/grahamhelton/atel · **Language:** Go · **License:** MIT

## What does it do?
atel records what a coding agent did in SQLite inside your project. It stores prompts, tool calls, results and model use reported by Pi, omp and Codex. After a session closes, view its timeline, find a failed command or turn repeated work into a script. No cloud account is needed.

A session becomes events: start, prompt, model use, tool start and tool finish. atel joins tool start and finish into one answer to "what was asked and returned?" Compare a failed command with its repaired version side by side. The developer mainly wants to turn steps an agent found into dependable scripts later.

Finishing setup does not prove recording began. Trust the project extension in Pi or hooks in Codex. Seeing `atel sessions` and a real tool event in its timeline is the first proof.

## Use cases
- Find a change made just before a failed build.
- Inspect tool parameters used by an agent.
- Fix instructions causing the same mistake.
- Keep a local record of a security experiment.
- Show which security test command ran in what order.
- See whether an AGENTS.md change reduces wrong tool use.
- Move a successful command sequence into a team script.

## Pros
- **A local file:** data is in `.atel` inside the project.
- **Events are paired:** read tool input and result together.
- **Kept out of Git:** setup adds the folder to `.gitignore`.
- **Review scope can be fixed;** the license is MIT.
- **It is ordinary SQLite:** ask questions with another SQL tool rather than depend on one screen.
- **A review excludes itself:** `atel scope create` fixes sessions and a cutoff, so the agent writing a report does not add its own work.
- **Agents can read history:** a small skill explains how to find tools that caused trouble.
- **Codex has another path:** record `codex exec --json` with `atel run` instead of hooks.

## Cons
- **It may record secrets unchanged:** prompts, source and passwords are not masked.
- **Old records are not removed:** you must plan for disk and privacy.
- **Not a complete computer log:** atel cannot see actions the agent did not report.
- **Windows is not directly supported** (#8), and Go 1.25.8+ is needed.
- **Multiple omp sessions may not separate well** (#7); maintenance stopped December 15.
- **Files may contain local paths:** read generated extensions and hooks before adding them to Git.
- **It records claims:** an agent saying tests passed is saved, but not proven without a real command result.
- **There is no graphical view:** people outside development may struggle with terminal timelines.
- **Records grow:** long tool output and source gather in one file, so watch disk and search time.

## Repo health
- **Data as of 2026-12-30:** Stars: **254** · Forks: **29** · Open issues/PRs: **6** · Last commit: [2026-12-15](https://github.com/grahamhelton/atel/commit/ea29a4fff812169c3843ebdc605c0f29469c4d1e) · Latest release: none · Last push: 2026-12-15 · Archived: no · [GitHub](https://github.com/grahamhelton/atel)
- Assessment (2026-12-30): **quiet** — opened on December 12, 2026 with no release. The documentation and items were reviewed; no session was recorded.

## Best practices
- **Scenario:** First setup → **How to use:** Try it with a fake project and secret, and see a real tool event in `atel timeline`.
- **Scenario:** Investigation → **How to use:** Find three tools before a failed command and repeat the job in a small script.
- **Scenario:** Retention → **How to use:** Exclude `.atel` from cloud backup and delete or encrypt its database weekly.
- **Scenario:** Recording proof → **How to use:** Ask an agent to run only `date`. Move to real work after seeing its arguments and result in `atel actions`.
- **Scenario:** Secret test → **How to use:** Print an invented key and search SQLite. When it appears unchanged, choose folder access and backup accordingly.
- **Scenario:** Weekly review → **How to use:** Find an error repeated more than twice in five sessions. Pick one repair: clearer instruction, better tool or small script.
- **Scenario:** Fixed scope → **How to use:** Create and name a scope before reporting, so later sessions do not change its result.
- **Scenario:** Sharing → **How to use:** Do not send the full database. Export related events, clean paths and customer data, and have another person read them.
- **Scenario:** Cleaning → **How to use:** Keep the report and scope after a project, then delete raw `.atel` data on a set date. Remember trash and backup copies.

Edit identically named files in two projects. Check that session search results point to the right working directory.

## Alternatives

- **[claude-mem](https://star-signal.winternai.workers.dev/en/repos/claude-mem/)** — memory system that records agent sessions, compresses them with AI, and injects relevant context into subsequent sessions.
- **[agentmemory](https://star-signal.winternai.workers.dev/en/repos/agentmemory/)** — local memory server providing persistent cross-session memory for AI coding agents.

## Verdict summary
- ✅ **Use:** If you will inspect Pi, omp or Codex sessions locally and manage sensitive data yourself.
- ❌ **Skip:** If you need automatic masking, a complete audit log or Windows support.
