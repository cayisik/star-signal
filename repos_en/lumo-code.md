# lumo-code — Terminal coding agent with data masking and change review

**Repo:** https://github.com/ProtonLumo/lumo-code · **Language:** Rust · **License:** GPL-3.0

## What does it do?
Lumo Code is Proton's privacy-focused coding agent for the terminal. It reads and edits files, runs commands and asks before risky work. With Lumo it reports encrypting requests to the inference server and keeping no server logs. It can mask personal data, review changes line by line and sign session records.

## Use cases
- Make code changes in the terminal with review.
- Mask email addresses and keys before requests.
- Check that a session record was not changed.
- Use an OpenAI-compatible or local model.

## Pros
- **Privacy is considered:** the Lumo route is encrypted and masking can be added.
- **Clear changes:** Ctrl+R shows the full session diff.
- **A folder boundary:** the agent is limited to the project where it starts.
- **Three operating systems** have packages, with GPL-3.0 source.

## Cons
- **It cannot yet be built from source:** private Proton packages prevent full independent verification.
- **A signature problem is reported:** missing signed manifests make some installs fall back to a checksum ([#16](https://github.com/ProtonLumo/lumo-code/issues/16)).
- **An install failure is open:** Windows returned 404 ([#20](https://github.com/ProtonLumo/lumo-code/issues/20)); today only the installer script address responded, and we did not download the package.
- **Claude keys may fail:** an API error remains open (#21).
- **Masking does not catch every secret;** another model does not use Proton's server terms.

## Repo health
- **Data as of 2026-12-30:** Stars: **309** · Forks: **23** · Open issues/PRs: **13** · Last commit: [2026-12-15](https://github.com/ProtonLumo/lumo-code/commit/ad85b8c867f985b957845558e43a86e49087967b) · Latest release: none · Last push: 2026-12-15 · Archived: no · [GitHub](https://github.com/ProtonLumo/lumo-code)
- Assessment (2026-12-30): **main is quiet** — opened on December 10, 2026, last changed December 15. There are no GitHub releases; packages come from Proton. The documentation and items were reviewed; the agent was not installed.

## Best practices
- **Scenario:** Privacy → **How to use:** Test `/privacy on` with fake personal data and add special terms it misses.
- **Scenario:** Installation → **How to use:** Compare package and version with Proton's security page; if a signature is missing, wait on important systems.
- **Scenario:** Code review → **How to use:** Read Ctrl+R changes and run tests; signed logs verify the record, not the code.

## Alternatives
- **fcode** — If you want a local-model tool whose source can be built.
- **Aider** — If you want an established, Git-focused agent.
- **Continue** — If you want help inside a code editor.

## Verdict summary
- ✅ **Use:** If you use a Proton account and value masking and detailed change review.
- ❌ **Skip:** If you need full offline use, verification from source, or trouble-free Claude API support.
