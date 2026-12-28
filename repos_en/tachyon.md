# tachyon — a Rust address search engine with a Photon-compatible API

**Repo:** https://github.com/marselnenaj/tachyon · **Language:** Rust · **License:** MIT

## What does it do?
Tachyon suggests addresses as you type and resolves coordinates to addresses. One Rust binary serves indexes for selected countries.

## Use cases
- Autocomplete delivery forms.
- Show the address of a map pin.

## Pros
- No separate database or JVM required.
- Tolerates missing accents and typos.

## Cons
- Weekly snapshots can lag new streets.
- Official address coverage varies by country.

## Repo health
- **Data as of 2026-12-28:** Stars: **469** · Forks: **46** · Open issues/PRs: **1** · Last commit: [2026-12-28](https://github.com/marselnenaj/tachyon/commit/8c748cbcd9f5f9f60941b860e60aa7f66d775d61) · Latest release: [v0.2.20](https://github.com/marselnenaj/tachyon/releases/tag/v0.2.20) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/marselnenaj/tachyon)
- Assessment (2026-12-28): Recent 0.2 release. Repeat published benchmarks with your queries.

## Best practices
- **Scenario:** Pilot → **How to use:** Load one country and verify building numbers.
- **Scenario:** Migration → **How to use:** Compare the top three results from Photon and Tachyon.

## Alternatives
- **Photon** — OpenSearch-backed search.
- **Nominatim** — OpenStreetMap address queries.

## Verdict summary
- ✅ **Use:** You want self-hosted address lookup.
- ❌ **Skip:** You expect live updates from prebuilt snapshots.
