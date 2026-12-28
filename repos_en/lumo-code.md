# lumo-code — Terminal coding agent with data masking and change review

**Repo:** https://github.com/ProtonLumo/lumo-code · **Language:** Rust · **License:** GPL-3.0

## What does it do?
Lumo Code reads and edits files and runs commands. It requests approval for risky actions and groups session changes in one view.

## Use cases
- Investigate bugs
- Edit code
- Give line-level feedback
- Verify session records

## Pros
- Masks custom terms.
- Ctrl+R displays diffs.
- Keeps a signed trace.
- Supports alternative providers such as Ollama.

## Cons
- Lumo processes requests on remote servers.
- Masking may miss secrets.
- Other providers have different data policies.
- MCP connections may require additional permissions.

## Repo health
- **Data as of 2026-12-28:** Stars: **305** · Forks: **23** · Open issues/PRs: **13** · Last commit: [2026-12-15](https://github.com/ProtonLumo/lumo-code/commit/ad85b8c867f985b957845558e43a86e49087967b) · Latest release: none · Last push: 2026-12-15 · Archived: no · [GitHub](https://github.com/ProtonLumo/lumo-code)
- Assessment (2026-12-28): Recent commit, no published GitHub release.

## Best practices
- **Scenario:** Privacy → **How to use:** Test `/privacy on` with sample data.
- **Scenario:** Review → **How to use:** Check for unexpected files with Ctrl+R.
- **Scenario:** Audit → **How to use:** Check the trace with `lumo verify` and test the code separately.

## Alternatives
- Aider — for Git-oriented edits
- Continue — for in-IDE assistance

## Verdict summary
- ✅ **Use:** If you want line-by-line review of agent edits in the terminal.
- ❌ **Skip:** If you expect fully offline processing while using Lumo cloud.
