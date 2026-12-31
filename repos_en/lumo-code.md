# lumo-code — Terminal coding agent with data masking and change review

**Repo:** https://github.com/ProtonLumo/lumo-code · **Language:** Rust · **License:** GPL-3.0

## What does it do?
Lumo Code is Proton's privacy-focused coding agent for the terminal. It reads and edits files, runs commands and asks before risky work. With Lumo it reports encrypting requests to the inference server and keeping no server logs. It can mask personal data, review changes line by line and sign session records.

Privacy has two parts that should not be mixed up. Encryption aims to stop others reading a request on its way, but Lumo's server still processes content to answer. Masking replaces emails, phones, cards and keys with placeholders before they leave your computer. It is not automatic magic: enable `/privacy on` and add company names yourself.

A session record is signed as a chain. `lumo verify` can show whether a line changed later. This does not prove correct code; it helps prove that recorded actions were not altered.

## Use cases
- Make code changes in the terminal with review.
- Mask email addresses and keys before requests.
- Check that a session record was not changed.
- Use an OpenAI-compatible or local model.
- Get one folder summary in CI with an API key.
- Keep agent commands for a team that needs audit records.
- Install on an offline Linux machine from a prepared folder.

## Pros
- **Privacy is considered:** the Lumo route is encrypted and masking can be added.
- **Clear changes:** Ctrl+R shows the full session diff.
- **A folder boundary:** the agent is limited to the project where it starts.
- **Three operating systems** have packages, with GPL-3.0 source.
- **You can comment on lines:** Ctrl+R lets you mark a line and return a note to the agent instead of describing the full change again.
- **Versions can be fixed:** choose a package with `LUMO_VERSION` and its place with `LUMO_INSTALL_DIR`, helping a team stay together.
- **The missing part is stated:** Proton says why source cannot build yet and which internal packages it needs.
- **Connections are broad:** MCP covers Slack, Jira, GitHub, Sentry and Proton Mail, with skills, hooks and plugins too.

## Cons
- **It cannot yet be built from source:** private Proton packages prevent full independent verification.
- **A signature problem is reported:** missing signed manifests make some installs fall back to a checksum ([#16](https://github.com/ProtonLumo/lumo-code/issues/16)).
- **An install failure is open:** Windows returned 404 ([#20](https://github.com/ProtonLumo/lumo-code/issues/20)); today only the installer script address responded, and we did not download the package.
- **Claude keys may fail:** an API error remains open (#21).
- **Masking does not catch every secret;** another model does not use Proton's server terms.
- **Plan checks may fail:** Proton Business with Lumo Plus was reported as rejected (#17). Test your account before a team purchase.
- **The wait is fixed:** a 120-second stall limit cannot change (#18), which may stop a slow local model.
- **Encrypted routing is only for Lumo:** OpenRouter or another address follows that provider's rules, whatever name appears on screen.

## Repo health
- **Data as of 2026-12-30:** Stars: **309** · Forks: **23** · Open issues/PRs: **13** · Last commit: [2026-12-15](https://github.com/ProtonLumo/lumo-code/commit/ad85b8c867f985b957845558e43a86e49087967b) · Latest release: none · Last push: 2026-12-15 · Archived: no · [GitHub](https://github.com/ProtonLumo/lumo-code)
- Assessment (2026-12-30): **main is quiet** — opened on December 10, 2026, last changed December 15. There are no GitHub releases; packages come from Proton. The documentation and items were reviewed; the agent was not installed.

## Best practices
- **Scenario:** Privacy → **How to use:** Test `/privacy on` with fake personal data and add special terms it misses.
- **Scenario:** Installation → **How to use:** Compare package and version with Proton's security page; if a signature is missing, wait on important systems.
- **Scenario:** Code review → **How to use:** Read Ctrl+R changes and run tests; signed logs verify the record, not the code.
- **Scenario:** Masking test → **How to use:** Prepare invented ID, bank, customer and project details. See which stay visible, add them to the list and test again.
- **Scenario:** Boundary check → **How to use:** Start in the project root and ask to read a harmless file one folder above. Do not work beside private folders until it refuses.
- **Scenario:** Slow model → **How to use:** Begin with a short Ollama question. Use a smaller model or parts if work over two minutes is cut off.
- **Scenario:** Keeping records → **How to use:** Store `lumo verify` output with the session file. Limit access as you would for source because it contains code and output.
- **Scenario:** Account sync → **How to use:** Tell a team that sessions also enter the Lumo account. Agree on policy before sign-in if that is not acceptable.
- **Scenario:** Updating → **How to use:** Use `lumo update --check` first. Install on a test computer and open it to others after checking the package.

## Alternatives

- **[fcode](https://star-signal.winternai.workers.dev/en/repos/fcode/)** — Rust coding agent with shared terminal and desktop sessions.
- **[jcode](https://star-signal.winternai.workers.dev/en/repos/jcode/)** — A resource-efficiency-focused terminal AI coding agent harness written in Rust.
- **[grok-build](https://star-signal.winternai.workers.dev/en/repos/grok-build/)** — SpaceXAI's (formerly xAI) Rust-based terminal coding agent and agent runtime with a full-screen TUI.
- **[SakanaCode](https://star-signal.winternai.workers.dev/en/repos/SakanaCode/)** — a terminal coding agent with an embeddable Rust core.

## Verdict summary
- ✅ **Use:** If you use a Proton account and value masking and detailed change review.
- ❌ **Skip:** If you need full offline use, verification from source, or trouble-free Claude API support.
