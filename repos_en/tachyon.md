# tachyon — a Rust address search engine with a Photon-compatible API

**Repo:** https://github.com/marselnenaj/tachyon · **Language:** Rust · **License:** MIT

## What does it do?
Tachyon is a search server that turns a typed address into a map location and a location into an address. It suggests while you type and can understand missing accents and small typos. Download ready data for selected countries and serve it with one Rust program. It is compatible with the Photon API, so some apps may only need a new server address.

## Use cases
- Suggest addresses in a delivery form.
- Find the address of a point dropped on a map.
- Reduce requests to an outside address service.
- Make your own CSV address list searchable.

## Pros
- **Simple infrastructure:** no Java, OpenSearch or separate database.
- **A low-memory target:** the project reports running data for the whole world within 2 GB.
- **Ready country packages:** they refresh weekly and downloads are verified.
- **Open comparison:** method and raw tables are documented; the license is MIT.

## Cons
- **It can return the wrong house:** numbered US streets may match an address on another street ([#75](https://github.com/marselnenaj/tachyon/issues/75)).
- **Measure Turkey yourself:** the README does not list it among countries enriched with an official register.
- **Not live data:** new streets do not appear immediately in weekly packages.
- **Missing source data means missing results;** a fast server cannot fix a wrong house number.
- **Speed and accuracy figures are the developer's:** test your own search patterns.

## Repo health
- **Data as of 2026-12-30:** Stars: **471** · Forks: **46** · Open issues/PRs: **9** · Last commit: [2026-12-28](https://github.com/marselnenaj/tachyon/commit/8c748cbcd9f5f9f60941b860e60aa7f66d775d61) · Latest release: [v0.2.20](https://github.com/marselnenaj/tachyon/releases/tag/v0.2.20) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/marselnenaj/tachyon)
- Assessment (2026-12-30): **active** — opened on December 9, 2026, now at 0.2.20. Regional address fixes continue. The documentation and reports were reviewed; Turkish data was not tested.

## Best practices
- **Scenario:** Turkey pilot → **How to use:** Prepare at least 200 real examples with neighborhood, street, building and door number, and count errors by province.
- **Scenario:** Moving from Photon → **How to use:** Send the same queries to both and compare the first three results and house numbers.
- **Scenario:** Delivery → **How to use:** Ask the user to confirm a house-level match on the map.

## Alternatives
- **Photon** — If Java/OpenSearch is fine and you want the original API.
- **Nominatim** — If you want a more established OpenStreetMap address search.
- **Google Maps API** — If you prefer a paid, managed service with wide coverage.

## Verdict summary
- ✅ **Use:** If you can run address search on your own server with few resources and test it for your country.
- ❌ **Skip:** If you need proven Turkish house numbers from day one, live map updates or a service guarantee.
