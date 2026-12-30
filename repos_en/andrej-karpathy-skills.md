# andrej-karpathy-skills — A single `CLAUDE.md` file derived from Karpathy's observations on LLM coding

**Repo:** https://github.com/multica-ai/andrej-karpathy-skills · **Language:** — (Markdown) · **License:** **none**

## What does it do?
A single `CLAUDE.md` file. It contains rules derived from Andrej Karpathy's observations on mistakes LLMs make while coding: models making wrong assumptions on the user's behalf and proceeding without checking, generating overly complex code/APIs, modifying code they don't understand as a side effect, and failing to clean up dead code. You place the file at the root of your project to align the agent's behavior. There is no codebase, tool, or service — just text.

**Repository layout.** Of 9 files in the [inspected Git tree](https://github.com/multica-ai/andrej-karpathy-skills/tree/2c606141936f1eeef17fa3043a72095b4765b9c2), 5 sit at the root. Leading directories by file count include `.claude-plugin/` (2), `.cursor/` (1) and `skills/` (1). The most frequent extensions under `.claude-plugin/` account for 2 `.json` files.

## Use cases
- Disciplining agent behavior from the start in a new project.
- Reducing the agent's tendency to "assume and keep going."
- Curbing over-abstraction and unnecessary file creation.
- Reducing "touched things it shouldn't have" mistakes in code reviews.
- Establishing a shared agent behavior contract across a team.
- Using it as a starting text for your own `CLAUDE.md`/`AGENTS.md` file.

## Pros
- **Zero setup:** copy-paste; no dependencies, services, or keys.
- **Accurate diagnosis:** the mistakes Karpathy lists (unchecked assumptions, over-engineering, altering misunderstood code) are genuinely common and familiar.
- **Small and readable:** 20 KB repo, 9 files; can be read and adapted in minutes.
- **Portable:** agent-agnostic; works in any tool that reads CLAUDE.md.
- **Free:** no license, yet no payment required to use.

## Cons
- **No license:** there is no explicit license in the README or files. Since copyright law defaults to "all rights reserved," **embedding it in a commercial product or redistributing it is legally unclear**. Attributing the source is a gesture of good faith, not legal permission.
- **Unupdated for 6 months:** last commit was April 20, 2026; model and agent capabilities have changed since then, so some points may be outdated.
- **Single file, no project context:** includes nothing project-specific like architecture, language, test culture, or code style; stays at the level of general principles.
- **No metrics:** no A/B tests or metrics proving the rules actually work; impact is anecdotal.
- **Star-to-content disproportion:** 228K stars is extraordinarily high for a 9-file text repo; popularity is not "verified utility."
- **No maintenance:** no issue/PR activity or release history; improvements happen in community forks.
- **False sense of security:** a well-written prompt won't compensate for poor architecture or missing tests.

## Repo health
- **Data as of 2026-12-22:** Stars: **242,511** · Forks: **24,146** · Open issues/PRs: **142** · Last commit: **2026-04-20** · Latest release: **none** · Last push: 2026-04-20 · Archived: no
- Assessment (2026-12-22): **stagnant** — no updates at all since the last commit and push on 20 April 2026 (2026-04-20) and no release has ever been published; despite 242,511 stars there is no maintenance signal.

**Development history.** The [28 commits examined on the default branch](https://github.com/multica-ai/andrej-karpathy-skills/commits/2c606141936f1eeef17fa3043a72095b4765b9c2/) span 10 distinct dates from 2026-01-27 through 2026-04-20. Of these, 8 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-04-20 · 2c60614](https://github.com/multica-ai/andrej-karpathy-skills/commit/2c606141936f1eeef17fa3043a72095b4765b9c2) — 4 additions and 0 deletions across 1 file. Files touched — `README.zh.md`.

- [2026-04-18 · fb7a22c](https://github.com/multica-ai/andrej-karpathy-skills/commit/fb7a22c8fda2c445197fe300bbc979045e1bca1c) — 102 additions and 0 deletions across 3 files. The largest line changes were in `.cursor/rules/karpathy-guidelines.mdc` and `CURSOR.md`.

- [2026-04-18 · fcd5d36](https://github.com/multica-ai/andrej-karpathy-skills/commit/fcd5d36cd2d2e31ef3342d95d7ac073525e460e2) — 169 additions and 0 deletions across 2 files. Files touched — `README.zh.md` and `README.md`.

## Best practices
- **Scenario:** Using it → **How to use:** Don't copy the file verbatim; take the principles and rewrite them around your project's language/architecture and your team's real pain points. Note the source and date.
- **Scenario:** Licensing → **How to use:** If you plan to embed it in a commercial product, get explicit permission from the author, or simply take inspiration and write your own text.
- **Scenario:** Verification → **How to use:** A/B test the rule set for 2 weeks: track metrics like "number of files added," "unnecessary abstraction," and "unwanted changes" on comparable tasks.
- **Scenario:** Updating → **How to use:** Review with newer models (especially reasoning models) whether older items are still necessary; some constraints may now be redundant.

**Worked example.** Ask for one null-value fix. Compare touched files, dependencies and the failing test. A smaller diff matters only with equal acceptance coverage. Check which assumptions were documented.

Related source — [EXAMPLES.md](https://github.com/multica-ai/andrej-karpathy-skills/blob/2c606141936f1eeef17fa3043a72095b4765b9c2/EXAMPLES.md).

## Alternatives
- **Your own `CLAUDE.md` / `AGENTS.md` file** — project-specific, full control; highest return.
- **superpowers / ECC** — broader behavior and workflow systems.
- **Anthropic's official skills** — clear licensing, maintained, safe for production.
- **Prompt guides from OpenAI/Google** — similar principle-level advice, openly licensed.

## Verdict summary
- ✅ **Use:** For drawing inspiration and adapting well-diagnosed principles when writing your own agent behavior file; as long as you handle the license situation so it doesn't block commercial use.
- ❌ **Skip:** If you expect a ready-made, maintained solution with a clear license; if you believe a single file will fix code quality; or if you treat a text unupdated for 6 months as an authority on current model behavior.
- ↻ **2026-12-03 check:** no updates since April 20 (~7.5 months), stars 228,112 → **238,163**. The "stagnant, static content" assessment holds.
