# atel — Project-local SQLite logs for coding agents

**Repo:** https://github.com/grahamhelton/atel · **Language:** Go · **License:** MIT

## What does it do?
atel records what a coding agent did in SQLite inside your project. It stores prompts, tool calls, results and model use reported by Pi, omp and Codex. After a session closes, view its timeline, find a failed command or turn repeated work into a script. No cloud account is needed.

## Use cases
- Find a change made just before a failed build.
- Inspect tool parameters used by an agent.
- Fix instructions causing the same mistake.
- Keep a local record of a security experiment.

## Pros
- **A local file:** data is in `.atel` inside the project.
- **Events are paired:** read tool input and result together.
- **Kept out of Git:** setup adds the folder to `.gitignore`.
- **Review scope can be fixed;** the license is MIT.

## Cons
- **It may record secrets unchanged:** prompts, source and passwords are not masked.
- **Old records are not removed:** you must plan for disk and privacy.
- **Not a complete computer log:** atel cannot see actions the agent did not report.
- **Windows is not directly supported** (#8), and Go 1.25.8+ is needed.
- **Multiple omp sessions may not separate well** (#7); maintenance stopped December 15.

## Repo health
- **Data as of 2026-12-30:** Stars: **254** · Forks: **29** · Open issues/PRs: **6** · Last commit: [2026-12-15](https://github.com/grahamhelton/atel/commit/ea29a4fff812169c3843ebdc605c0f29469c4d1e) · Latest release: none · Last push: 2026-12-15 · Archived: no · [GitHub](https://github.com/grahamhelton/atel)
- Assessment (2026-12-30): **quiet** — opened on December 12, 2026 with no release. The documentation and items were reviewed; no session was recorded.

## Best practices
- **Scenario:** First setup → **How to use:** Try it with a fake project and secret, and see a real tool event in `atel timeline`.
- **Scenario:** Investigation → **How to use:** Find three tools before a failed command and repeat the job in a small script.
- **Scenario:** Retention → **How to use:** Exclude `.atel` from cloud backup and delete or encrypt its database weekly.

## Alternatives
- **claude-show-your-work** — If you will turn a Claude session into a record for people.
- **Langfuse** — If you want team dashboards and application tracing.
- **Git history** — If committed file changes are enough.

## Verdict summary
- ✅ **Use:** If you will inspect Pi, omp or Codex sessions locally and manage sensitive data yourself.
- ❌ **Skip:** If you need automatic masking, a complete audit log or Windows support.
