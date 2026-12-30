# freemux — A Rust terminal interface for coordinating coding agents

**Repo:** https://github.com/adam0307a/freemux · **Language:** Rust · **License:** MIT

## What does it do?
freemux provides the `fmx` command, which lets one coding agent give work to others and collect the answers. It recognizes 10 command line tools, including Claude Code and Codex. It is one Rust program of about 12 MB. By default, assigned work can only read files.

## Use cases
- Have a second agent review code.
- Ask several models about a hard question.
- Make changes in a separate working folder.
- Hand terminal work to another agent.

## Pros
- **A safer start:** tasks are read-only by default.
- **Changes can be separated:** `--worktree` uses another Git copy without touching the main folder.
- **Easy takeover:** Ctrl+G moves you into the agent's session.
- **Downloads are checked:** the installer verifies the file's SHA256 hash.

## Cons
- **Each agent uses its own quota:** asking several the same question costs more.
- **Accounts and tools are not included:** every command line tool you use must be installed and signed in.
- **Read-only does not mean private:** an assigned agent may send file contents to its provider.
- **A separate folder is not full isolation:** a worktree separates Git changes but does not sandbox commands.
- **It is early:** options in v0.5.3 may change; test your flow after updates.

## Repo health
- **Data as of 2026-12-30:** Stars: **198** · Forks: **24** · Open issues/PRs: **2** · Last commit: [2026-12-22](https://github.com/adam0307a/freemux/commit/052d3e828b029d9cab24a15405c3771227b9127d) · Latest release: [v0.5.3](https://github.com/adam0307a/freemux/releases/tag/v0.5.3) (2026-12-22) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/adam0307a/freemux)
- Assessment (2026-12-30): **active** — last changed on December 22, 2026. The only open items are dependency updates. The documentation was reviewed; no agent handoff was run.

## Best practices
- **Scenario:** Second opinion → **How to use:** Ask for a read-only review with a short diff and acceptance rule.
- **Scenario:** Code change → **How to use:** Use `--worktree`, run tests, then merge the difference by hand.
- **Scenario:** Many agents → **How to use:** Start with two and compare quota use.

## Alternatives
- **tmux** — If managing several terminals yourself is enough.
- **Claude Code subagents** — If all work stays inside the same tool.
- **Orca** — If you want a visual app for agents and worktrees.

## Verdict summary
- ✅ **Use:** If you have several coding agents installed and want to pass small, supervised tasks between them.
- ❌ **Skip:** If one agent is enough or code must not go to a second provider.
