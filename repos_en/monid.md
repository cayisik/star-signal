# monid — the open connector layer for the "OpenRouter for agent tools" platform

**Repo:** https://github.com/monid-ai/monid · **Language:** TypeScript · **License:** MIT

## What does it do?
Monid is a marketplace that lets AI agents access 2,000+ paid tools (web search, scraping, company/person enrichment, media generation, etc.) through a single balance and key; this repo is its **connector layer**. Each provider and endpoint is defined declaratively with `defineProvider` / `defineEndpoint`: request schemas, timeouts, and the usage (pricing) model are written directly in code. The engine executes this definition and performs billing via the raw response envelope.

**Repository layout.** Of 4206 files in the [inspected Git tree](https://github.com/monid-ai/monid/tree/20cc266742c9d6bf1da43eb99914817670899378), 9 sit at the root. Leading directories by file count include `connectors/` (3757), `openspec/` (267) and `shared/` (115). The most frequent extensions under `connectors/` account for 2286 `.ts`, 1466 `.json` and 5 `.md` files. 448 source files match test naming patterns, including [scripts/test-ci.sh](https://github.com/monid-ai/monid/blob/20cc266742c9d6bf1da43eb99914817670899378/scripts/test-ci.sh) and [scripts/lib.test.ts](https://github.com/monid-ai/monid/blob/20cc266742c9d6bf1da43eb99914817670899378/scripts/lib.test.ts). This counts files, not test cases or coverage. There are 3 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/monid-ai/monid/blob/20cc266742c9d6bf1da43eb99914817670899378/.github/workflows/ci.yml) and [.github/workflows/drift.yml](https://github.com/monid-ai/monid/blob/20cc266742c9d6bf1da43eb99914817670899378/.github/workflows/drift.yml) for triggers and runner environments.

## Use cases
- Adding your own API as a connector to the Monid catalog (via PR).
- Studying the platform's pricing models and request contract to write your own integration.
- Running the engine locally with your own provider keys (`deno task engine:run`).
- Learning patterns from the reference connector (`connectors/exa`).
- Querying catalog and endpoint contracts from the CLI (`deno task catalog ...`).
- Using its fixture-based test setup as an example for your own connectors.

## Pros
- Fully declarative structure: no client/adapter boilerplate, making it easy for agents to author connectors.
- Compile-time validation with TypeScript + Zod schemas and `deno check`.
- 188+ replay tests run offline without network access; no real API keys needed in CI.
- Pricing model (call / result / unit) is explicit in the definition; provider errors result in zero charge.
- MIT license and readable directory layout (`provider.ts`, `endpoints/<name>/`).
- Fast-moving, actively maintained project (latest commit Dec 2026).

## Cons
- Tied to the Deno ecosystem; requires adaptation for teams accustomed to Node.js.
- The repo is not the entire product: only the connector layer; the hosted service is closed source.
- Catalog counts are inconsistent: README says "2,000+ tools / 72+ providers," while the website and reviews cite different figures between 1,300 and 2,499.
- The catalog is heavily concentrated in one provider (TikHub alone is ~56%); "diversity" claims should be read carefully.
- `discover` ranking doesn't factor in price: it has been reported to rank an endpoint 26× more expensive first for the same task.
- As of Sep 2026, missing privacy policy/terms and lack of per-key spend limits are serious enterprise blockers (may have been partially fixed later).

## Repo health
- **Data as of 2026-12-22:** Stars: **6,070** · Forks: **831** · Open issues/PRs: **258** · Last commit: **2026-12-21** · Latest release: **catalog-v0.0.5** (2026-11-03) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-21 and last push 2026-12-21 keep daily development going; 6,070 stars and 258 open issues/PRs show rapid growth (latest release 2026-11-03).

**Development history.** The [30 commits examined on the default branch](https://github.com/monid-ai/monid/commits/20cc266742c9d6bf1da43eb99914817670899378/) span 7 distinct dates from 2026-12-22 through 2026-12-30. Of these, 8 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

## Best practices
- **Scenario:** Adding your own API to the catalog → **How to use:** Use `connectors/exa` as a template, write `provider.ts` + `endpoints/<name>/endpoint.ts`, record fixtures, and verify offline with `deno task check && deno task test`.
- **Scenario:** Controlling agent tool selection by price → **How to use:** Sort the price field in `discover` results yourself; don't rely on the ranking, and verify the schema and pricing model with `inspect` first.
- **Scenario:** Cost protection in production → **How to use:** Per-key budgets aren't guaranteed on the platform side; enforce your own spend cap and endpoint allowlist prior to calling.
- **Scenario:** Understanding provider error behavior → **How to use:** Read `run` status as `FAILED` (Monid infrastructure) vs. `COMPLETED` (provider returned 4xx/5xx, zero charge); keep in mind that empty or wrong responses returning 200 are not refunded.
- **Scenario:** Testing locally with your own key → **How to use:** Run `export <PROVIDER>_CREDENTIALS_API_KEY=...` followed by `deno task engine:run '<provider>#<endpoint>'`.

**Worked example.** Compare required fields and responses across connectors. Null and omitted fields can differ. Start with read-only listings.

Related source — [DEVELOPMENT.md](https://github.com/monid-ai/monid/blob/20cc266742c9d6bf1da43eb99914817670899378/DEVELOPMENT.md).

## Alternatives
- **Composio** — If the agent needs to perform actions in a user's own apps (Gmail, HubSpot, etc.); Monid handles "buying data that isn't in anyone's account."
- **Pipedream Connect** — If you want to embed per-user OAuth connection flows into your product.
- **Arcade** — If you need per-user authorization and enterprise policy/self-hosting.
- **treg** — Open-source counterpart; if private API registration and bringing your own credentials matter.
- **Docker MCP Gateway / agentgateway** — If you want to put a single endpoint and audit log in front of MCP servers you already run.

## Verdict summary
- ✅ **Use:** To expose your own API in an agent-accessible catalog, study its billing/schema patterns, or test the engine locally.
- ❌ **Skip:** If you don't want to install Deno, expect the full behavior of the hosted product from this repo, or will process customer personal data without privacy/contractual guarantees.
