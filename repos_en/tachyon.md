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
- Last commit: [2026-12-23](https://github.com/marselnenaj/tachyon/commit/83e4e1cca39837d9e3bcae7f28805a8cf3b1af54) · Stars: **466** · Forks: 44 · Open issues/PRs: 5 · Latest release: [v0.2.19](https://github.com/marselnenaj/tachyon/releases/tag/v0.2.19) (2026-12-23)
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
