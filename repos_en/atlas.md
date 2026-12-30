# atlas — an interactive map of code and changes for Claude Code

**Repo:** https://github.com/papapitufo/atlas · **Language:** JavaScript · **License:** MIT

## What does it do?
Atlas is a Claude Code plugin that shows a codebase as boxes you open and close. When `/atlas` runs, Claude groups files by what they do, and the tool adds real imports, database tables and Git history. Choose a commit or Claude turn on the timeline to see changed parts. The `/flow` command draws one request's path through the code step by step.

## Use cases
- Understand the structure of a new project quickly.
- Follow how a payment request reaches the database.
- Review what Claude changed in its last turn.
- Find which files use a table.
- Explain the main workflow to a new team member.

## Pros
- **It opens in place:** go from app to file without changing pages.
- **Meaning and facts together:** Claude names the groups, while links are extracted from code.
- **A change timeline:** Claude's uncommitted work appears too.
- **Database support:** it can read SQL, Prisma, Drizzle, JPA and other schemas.
- **A local mode** and the MIT license.

## Cons
- **The default page is not local:** `/atlas` publishes a private Claude artifact. That copy contains code excerpts, diffs and your prompts.
- **Sharing widens access:** anyone who can open the page can read the embedded code; only `--no-source` leaves it out.
- **Dynamic links can be missed:** SQL or calls built at run time may not appear as arrows.
- **Grouping is interpretation:** Claude's names and boundaries may differ from the team's real architecture.
- **PHP support is incomplete:** a request for `use` links is open ([#41](https://github.com/papapitufo/atlas/issues/41)).
- **It depends on Claude Code,** and the first large map uses tokens.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,027** · Forks: **81** · Open issues/PRs: **1** · Last commit: [2026-12-29](https://github.com/papapitufo/atlas/commit/1ce5a93397afa7cbc0e16fb5a76f91fa5e780019) · Latest release: [v0.9.1](https://github.com/papapitufo/atlas/releases/tag/v0.9.1) (2026-12-29) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/papapitufo/atlas)
- Assessment (2026-12-30): **active** — opened on December 7, 2026, now at 0.9.1 with one open item. The documentation was reviewed; no map was produced.

## Best practices
- **Scenario:** Private repo → **How to use:** Use `/atlas local` as the first command, or set `"publish": false` in `.atlas/model.json`.
- **Scenario:** Sharing → **How to use:** Build with `--no-source`, then open the page and check whether prompts and diffs remain.
- **Scenario:** Code review → **How to use:** Start from the changed box, then read the real diff and test; do not treat an arrow as proof.
- **Scenario:** Explaining a flow → **How to use:** Give `/flow` a test example instead of real personal data.

## Alternatives
- **owlr-ai** — If you want to watch an agent live in the editor and use different agents.
- **Mermaid** — If a small diagram maintained by hand is enough.
- **OpenTelemetry** — If you want to measure which calls really happen in production.

## Verdict summary
- ✅ **Use:** If you use Claude Code and want to study a large project and its recent changes on a map.
- ❌ **Skip:** If no part of the code may enter a published page and you cannot enforce the local setting.
