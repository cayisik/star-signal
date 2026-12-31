# fcode — Rust coding agent with shared terminal and desktop sessions

**Repo:** https://github.com/ftooling/fcode · **Language:** Rust · **License:** AGPL-3.0-or-later

## What does it do?
fcode is a local coding agent usable from a terminal, desktop app or code editor. The same session continues across interfaces and history stays on your computer. Connect your own API key or a local model server such as Ollama. It offers undo, trials in a separate Git copy and command isolation.

fcode uses a background service. A terminal session stays there, and the desktop app can continue it. It keeps a short check of lines read from a file. If you or another agent changed them later, an edit based on old text is refused. This is more careful than relying only on a filename.

`/swarm` makes a plan, asks a critic to examine it and divides work. Do not assume it is cheaper or more correct every time. One-file fixes suit an ordinary command, while separate modules may suit several agents.

## Use cases
- Review work started in the terminal on a desktop.
- Ask code questions with a local model.
- Try a risky change in a separate worktree.
- Split a large job among agents.
- See what a local LM Studio model can do in a real repo.
- Continue on desktop without losing a terminal session.
- Get one code review result from a script.

## Pros
- **It stops without a boundary:** commands do not run if system isolation cannot start.
- **It tries not to overwrite newer files:** an edit is refused if read lines changed.
- **Undo and trials:** `/undo` and `--worktree=try` are available.
- **Many platforms:** Windows, macOS and Linux with broad model choice.
- **Read lines are protected:** a line check notices changed content even if the filename stays the same, helping stop two agents editing one place.
- **Idle use is light:** the project reports about 15 MiB for its background service, so the full desktop need not stay open.
- **Editors can connect:** ACP support is another path between a terminal and one fixed editor.
- **Missing connections are marked:** `/connect` names providers that do not yet work rather than treating every number equally.
- **There is a quick check:** `fcode doctor` examines folders, provider keys and tools before the first job.

## Cons
- **No isolation in WSL and SSH sessions:** the README says this is not supported yet.
- **A gap in whole-file writes:** a request to block overwriting a file changed after reading remains open (#139).
- **Long work cannot fully resume:** support after restarts and provider limits is still requested (#148).
- **Parallel agents can be costly** and may repeat work.
- **Signing is unfinished;** verify Windows files with SHA-256. Review AGPL terms before using it in a product.
- **7/7 is limited proof:** success in seven short tasks does not measure reliability in large repos.
- **Earlier choices may be lost:** moving a long session to desktop does not prove the model still sees every command output. Read its summary.
- **Versions move fast:** it soon went from 1.0 to a 1.1 candidate. Test whether different clients can share one session safely.
- **Hooks remain unfinished:** folder and session events for plugins are still requests, so do not design a workflow around them yet.

## Repo health
- **Data as of 2026-12-30:** Stars: **362** · Forks: **12** · Open issues/PRs: **36** · Last commit: [2026-12-30](https://github.com/ftooling/fcode/commit/b16c47026ee0a52d87adc940c4e5ae440fe901b3) · Latest release: [v1.0.10](https://github.com/ftooling/fcode/releases/tag/v1.0.10) (2026-12-28) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/ftooling/fcode)
- Assessment (2026-12-30): **very active** — opened on December 17, 2026, with 1.0.10 released and 1.1 in preparation. The documentation and items were reviewed; it was not installed.

## Best practices
- **Scenario:** First job → **How to use:** Run `fcode doctor`, then fix a small bug with `fcode run --worktree=try` and read the diff.
- **Scenario:** Remote machine → **How to use:** Use a separate user or container over SSH or WSL; do not rely on fcode's boundary.
- **Scenario:** Parallel work → **How to use:** Give two tasks with separate files and compare model cost with one agent.
- **Scenario:** Preparation → **How to use:** Run `doctor` and read the sandbox line. Do not run commands in an important repo if it says missing or failed.
- **Scenario:** One change → **How to use:** Ask for one test repair in a new worktree. Apply its difference yourself and confirm `/undo` restores the prior state.
- **Scenario:** Two interfaces → **How to use:** Continue one question from terminal and desktop. Move to important work only if message order, model and changed files agree.
- **Scenario:** Several agents → **How to use:** Give one interface files and another tests. Decide first who may change shared settings.
- **Scenario:** Local model → **How to use:** Compare success and finish time over ten tasks. Do not call a fast incomplete answer a free solution.
- **Scenario:** Windows download → **How to use:** Get `SHA256SUMS.txt` from the official page. Until production signing is ready, do not trust only the fcode icon.

## Alternatives

- **[jcode](https://star-signal.winternai.workers.dev/en/repos/jcode/)** — A resource-efficiency-focused terminal AI coding agent harness written in Rust.
- **[lumo-code](https://star-signal.winternai.workers.dev/en/repos/lumo-code/)** — Terminal coding agent with data masking and change review.
- **[a0lite](https://star-signal.winternai.workers.dev/en/repos/a0lite/)** — A terminal agent built on the Python standard library.

## Verdict summary
- ✅ **Use:** If you want one coding session across interfaces with your own model.
- ❌ **Skip:** If you need enforced SSH isolation, flawless long sessions or a permissively licensed embeddable core.
