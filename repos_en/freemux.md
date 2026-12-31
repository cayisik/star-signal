# freemux — A Rust terminal interface for coordinating coding agents

**Repo:** https://github.com/adam0307a/freemux · **Language:** Rust · **License:** MIT

## What does it do?
freemux provides the `fmx` command, which lets one coding agent give work to others and collect the answers. It recognizes 10 command line tools, including Claude Code and Codex. It is one Rust program of about 12 MB. By default, assigned work can only read files.

`fmx` opens one terminal screen. Choose an agent for a chat, ask several together or pass A's result to B and then C. It can read an old Claude Code or Codex session from disk and continue elsewhere. Reading makes no model call, but the new agent uses its own quota.

For edits, `--worktree` begins from your present uncommitted work and later shows only the worker's change. Read it in `F6`, run tests with `--verify` and return failure to the same agent before accepting.

## Use cases
- Have a second agent review code.
- Ask several models about a hard question.
- Make changes in a separate working folder.
- Hand terminal work to another agent.
- Move simple review to another provider when an expensive quota ends.
- Have three models criticize one plan and find shared concerns.
- Continue an old IDE conversation from the terminal.

## Pros
- **A safer start:** tasks are read-only by default.
- **Changes can be separated:** `--worktree` uses another Git copy without touching the main folder.
- **Easy takeover:** Ctrl+G moves you into the agent's session.
- **Downloads are checked:** the installer verifies the file's SHA256 hash.
- **It tries to remove secrets:** known keys and password forms are hidden when a session moves.
- **Quota is visible:** `F1` shows backends, and you can choose another when a limit ends.
- **Cloned repos cannot raise access:** their settings may not expand MCP and verification rules.
- **MCP is optional:** start in a terminal and add Claude Desktop or Cursor later.

## Cons
- **Each agent uses its own quota:** asking several the same question costs more.
- **Accounts and tools are not included:** every command line tool you use must be installed and signed in.
- **Read-only does not mean private:** an assigned agent may send file contents to its provider.
- **A separate folder is not full isolation:** a worktree separates Git changes but does not sandbox commands.
- **It is early:** options in v0.5.3 may change; test your flow after updates.
- **Redaction is not certain:** customer names, new key forms or code secrets may remain. Treat session transfer as sharing data.
- **Ten tools change separately:** a provider update can break an option, so test the full chain again.
- **A cheap model may create more work:** if its review is wrong, you may pay a stronger one to repeat it.

## Repo health
- **Data as of 2026-12-30:** Stars: **198** · Forks: **24** · Open issues/PRs: **2** · Last commit: [2026-12-22](https://github.com/adam0307a/freemux/commit/052d3e828b029d9cab24a15405c3771227b9127d) · Latest release: [v0.5.3](https://github.com/adam0307a/freemux/releases/tag/v0.5.3) (2026-12-22) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/adam0307a/freemux)
- Assessment (2026-12-30): **active** — last changed on December 22, 2026. The only open items are dependency updates. The documentation was reviewed; no agent handoff was run.

## Best practices
- **Scenario:** Second opinion → **How to use:** Ask for a read-only review with a short diff and acceptance rule.
- **Scenario:** Code change → **How to use:** Use `--worktree`, run tests, then merge the difference by hand.
- **Scenario:** Many agents → **How to use:** Start with two and compare quota use.
- **Scenario:** Setup → **How to use:** Connect one backend and ask it to explain a file. Confirm that Git status does not change.
- **Scenario:** Moving a session → **How to use:** Preview text. Remove project name, customer data and keys from command output before giving it to another agent.
- **Scenario:** Chain → **How to use:** Give review first and one small repair second. Let a third agent read the difference without giving all three write access.
- **Scenario:** Verification → **How to use:** Limit `--verify` to the smallest useful test and one retry, so a broken test does not spend forever.
- **Scenario:** Fallback → **How to use:** Set a separate limit before moving from cheap to strong. Private code must not go to an unwanted provider because quota ended.
- **Scenario:** Accepting work → **How to use:** Read file count and deletions in `F6`. Run the test once more in the main folder after Apply.

Open the same project on different branches in two terminals. Verify the current directory and branch when switching sessions.

## Alternatives

- **[herdr](https://star-signal.winternai.workers.dev/en/repos/herdr/)** — terminal workspace where coding agents live.
- **[orca](https://star-signal.winternai.workers.dev/en/repos/orca/)** — An open-source agent IDE for running and managing multiple coding agents in parallel.

## Verdict summary
- ✅ **Use:** If you have several coding agents installed and want to pass small, supervised tasks between them.
- ❌ **Skip:** If one agent is enough or code must not go to a second provider.
