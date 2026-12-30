# fcode — Rust coding agent with shared terminal and desktop sessions

**Repo:** https://github.com/ftooling/fcode · **Language:** Rust · **License:** AGPL-3.0-or-later

## What does it do?
fcode is a local coding agent usable from a terminal, desktop app or code editor. The same session continues across interfaces and history stays on your computer. Connect your own API key or a local model server such as Ollama. It offers undo, trials in a separate Git copy and command isolation.

## Use cases
- Review work started in the terminal on a desktop.
- Ask code questions with a local model.
- Try a risky change in a separate worktree.
- Split a large job among agents.

## Pros
- **It stops without a boundary:** commands do not run if system isolation cannot start.
- **It tries not to overwrite newer files:** an edit is refused if read lines changed.
- **Undo and trials:** `/undo` and `--worktree=try` are available.
- **Many platforms:** Windows, macOS and Linux with broad model choice.

## Cons
- **No isolation in WSL and SSH sessions:** the README says this is not supported yet.
- **A gap in whole-file writes:** a request to block overwriting a file changed after reading remains open (#139).
- **Long work cannot fully resume:** support after restarts and provider limits is still requested (#148).
- **Parallel agents can be costly** and may repeat work.
- **Signing is unfinished;** verify Windows files with SHA-256. Review AGPL terms before using it in a product.

## Repo health
- **Data as of 2026-12-30:** Stars: **362** · Forks: **12** · Open issues/PRs: **36** · Last commit: [2026-12-30](https://github.com/ftooling/fcode/commit/b16c47026ee0a52d87adc940c4e5ae440fe901b3) · Latest release: [v1.0.10](https://github.com/ftooling/fcode/releases/tag/v1.0.10) (2026-12-28) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/ftooling/fcode)
- Assessment (2026-12-30): **very active** — opened on December 17, 2026, with 1.0.10 released and 1.1 in preparation. The documentation and items were reviewed; it was not installed.

## Best practices
- **Scenario:** First job → **How to use:** Run `fcode doctor`, then fix a small bug with `fcode run --worktree=try` and read the diff.
- **Scenario:** Remote machine → **How to use:** Use a separate user or container over SSH or WSL; do not rely on fcode's boundary.
- **Scenario:** Parallel work → **How to use:** Give two tasks with separate files and compare model cost with one agent.

## Alternatives
- **a0lite** — If you want a smaller terminal agent that is easy to read.
- **Codex CLI** — If you will use a more established tool with an OpenAI account.
- **Aider** — If simple, Git-centered code editing is enough.

## Verdict summary
- ✅ **Use:** If you want one coding session across interfaces with your own model.
- ❌ **Skip:** If you need enforced SSH isolation, flawless long sessions or a permissively licensed embeddable core.
