# ponytail — a single-file skill giving the agent the "laziest senior developer in the room" persona, teaching that the best code is the code you don't write

**Repo:** https://github.com/DietrichGebert/ponytail · **Language:** JavaScript (core product is a single prompt) · **License:** MIT

## What does it do?
A skill that places a single prompt (`skills/ponytail/SKILL.md`) identically across nearly twenty agents. It does not prevent the agent from understanding the task; instead, it enforces a seven-rung "ladder" when choosing a solution: (1) should this even exist, (2) does it already exist in the codebase, (3) does the standard library do it, (4) does the platform have a built-in feature, (5) is there an already-installed dependency, (6) can it be done in one line, (7) only then, the smallest version that works. On top of that come `/ponytail-review` (reads the diff with a senior's eye and breakage scenarios), `/ponytail-audit` (ranks the entire repo), `/ponytail-debt` (collects `shortcut:` comments into a ledger), and a cost/token band in Claude Code.

## Use cases
- **Features in an existing repo:** When asked to "add a date picker," shrinking an agent that would install a library and write 335 lines down to 10 lines using the repo's `Input` + the browser's native picker.
- **Over-engineering brake:** Curbing the tendency to generate microservices, abstraction layers, and config files.
- **Pre-merge review:** A review flow that also catches files not in the diff that break due to the change.
- **Technical debt harvesting:** Regularly turning "fix later" markers into a tracked ledger.
- **Cost visibility:** Seeing the session's token/cost/duration band if you use Claude Code.
- **Style standard:** Carrying a "don't write unnecessary code" culture across a team with a single file.

## Pros
- **Publishes measurements:** 39 tasks, same agent (Opus 5.5), 5 repeats, real FastAPI+React repo: code −53%, duration −41%, cost −26%, tokens −45%; test coverage on risky logic 98% (68% without the skill). Methodology and limitations are in the repo.
- **Honest definition of "lazy":** Validation, error handling, security, and accessibility are not on the cut list; passed 30/30 on security tasks.
- **Portability:** Claude Code, Codex, Cursor, Copilot, OpenCode, Gemini, Devin CLI, Hermes Agent, Qoder, Grok Build… the same prompt; `AGENTS.md` for the rest.
- **Single file:** The core product is `skills/ponytail/SKILL.md`; easy to read, fork, and trim for your own team. Not a locked-in service.
- **Useful command suite:** Requiring review/audit to report the quartet "what it does, what breaks, how to fix, what happens if skipped" for every finding stands out clearly from generic "LGTM" reviews.
- **MIT and mature cadence:** 30 releases, v5.3.3 (29 October 2026), 100+ contributors, active issue traffic.

## Cons
- **Author's own benchmark:** Measured on Claude Code + a single model with the author's task set. There is no evidence to expect the same ratios in environments like Cursor/Copilot/DSH.
- **"Less code" isn't always "good code":** The ladder can cut out abstractions you will actually need; there is a risk of rewriting the same area three times as a feature grows later.
- **The band is Claude Code only:** Requires 2.1.290+; does not work in the VS Code panel, cloud sessions, or with `claude -p`.
- **Known bugs in the band:** Memory climbing to ~18 GB on macOS in repos with long lines (#1443), disabling Claude Code's Code Mode even when the band is hidden (#1433), and lack of a hide button or non-English text (#1432).
- **43 open issues:** Case sensitivity on Windows (#1440), not counting in Vue single-file components (#1439), skill failing to load in Kilo (#1418), status bar warning repeating every session (#1419).
- **No official DSH support:** DeepSeek Harness is not on the supported agents list; in DSH it can only be used by copying `AGENTS.md` or installing it as a skill.
- **Fake copy warning:** The README says "install only from GitHub/npm; any copy carrying `.exe`/`.dll` is not mine" — watch out for lookalike package names.

## Repo health
- **Live (2026-12-03):** Stars: **203.891** · Forks: **11.690** · Open issues/PRs: **374** · Last push: 2026-11-22 · Latest release: **v5.3.3** (2026-10-29)
- Last commit: **29 October 2026** (docs after `v5.3.3`) · Stars: **192.639** · Open issues: **43** (254 including PRs) · Latest release: **v5.3.3 (29 October 2026)**, 30 releases
- Created: 12 June 2026 · ~13 MB · 100+ contributors · MIT · ~20 supported agents
- Assessment: **very active and popular** — though there is rapid churn after the v5 "from-scratch rewrite" and an accumulating bug backlog on the band side

## Best practices
- **Scenario:** First trial → **How to use:** In Claude Code, `/plugin marketplace add DietrichGebert/ponytail` + `/plugin install ponytail@ponytail`; in another agent, copy `AGENTS.md` to the repo root. Don't start with `ultra` right away; start with `full`.
- **Scenario:** DSH / `AGENTS.md`-based agent → **How to use:** Add it to `AGENTS.md` at the project root instead of spreading it as a global rule; that way the "smallest change" rule applies in personal repos without forcing it on someone else's repo.
- **Scenario:** Review → **How to use:** Run `/ponytail-review` before merging and split findings into "must fix / should fix"; explicitly specify the `uncommitted` / `staged` / `branch` target, otherwise the scope remains ambiguous.
- **Scenario:** Debt → **How to use:** Run `/ponytail-debt` once a week; capture `shortcut:` comments into the ledger and write a "when to revisit" date for each one. Otherwise "later" never comes.
- **Scenario:** Test balance → **How to use:** Don't leave the ladder on its own; ponytail's "one test for branching logic" rule only really holds if the repo enforces lint + tests. Without a test pipeline, "less code" quietly turns into "untested code."

## Alternatives
- **andrej-karpathy-skills (in the archive)** — similar "keep it simple" philosophy, with less persona and fewer benchmark claims.
- **superpowers / TDD-focused skills** — if you want test-first discipline; ponytail limits testing to "risky logic."
- **Your own `AGENTS.md` rule list** — a 5–10 line "search first, then write" rule delivers much the same effect in most projects without carrying a 13 MB repo.
- **CodeRabbit / human review for code inspection** — if the real need is "catching what breaks in a diff," tools independent of an agent persona are more reliable.

## Verdict summary
- ✅ **Use:** If you work in a codebase where the agent constantly produces unnecessary abstractions/libraries; if you want to back cost and token savings with something measured; if you use Claude Code (for the status band).
- ❌ **Skip:** If you are building a long-lived architecture known to grow (the ladder cuts out abstractions too); if you expect official support in DSH; if you plan to delegate code review solely to an agent persona.
