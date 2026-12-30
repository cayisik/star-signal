# tachyon — a Rust address search engine with a Photon-compatible API

**Repo:** https://github.com/marselnenaj/tachyon · **Language:** Rust · **License:** MIT

## What does it do?
Tachyon is a search server that turns a typed address into a map location and a location into an address. It suggests while you type and can understand missing accents and small typos. Download ready data for selected countries and serve it with one Rust program. It is compatible with the Photon API, so some apps may only need a new server address.

Address search has two jobs. Forward search turns typed text into a map point, while reverse search goes from point to address. Tachyon downloads each country as one ready file and opens it without loading all of it into memory. It can therefore run on a small server without another search database.

Data comes from OpenStreetMap. Official address records are added for six European countries. Elsewhere the service may still work, but house-number success depends on what volunteers entered in the map.

## Use cases
- Suggest addresses in a delivery form.
- Find the address of a point dropped on a map.
- Reduce requests to an outside address service.
- Make your own CSV address list searchable.
- Fill district and street from a property's location.
- Convert a field team's CSV address list to coordinates.
- Offer one country's address search in a restricted network.

## Pros
- **Simple infrastructure:** no Java, OpenSearch or separate database.
- **A low-memory target:** the project reports running data for the whole world within 2 GB.
- **Ready country packages:** they refresh weekly and downloads are verified.
- **Open comparison:** method and raw tables are documented; the license is MIT.
- **Download only needed countries:** begin with short codes such as `TACHYON_SHARDS="at de ch"` rather than storing the whole world.
- **Restarting is light:** unchanged files are skipped and downloads are checked with SHA-256, making weekly updates easier.
- **Five engines are compared:** Nominatim, Pelias and Typesense were measured beside Photon, with more than 20,000 questions kept hidden during tuning.
- **Results use a standard form:** GeoJSON may work with Leaflet and MapLibre without a separate converter.

## Cons
- **It can return the wrong house:** numbered US streets may match an address on another street ([#75](https://github.com/marselnenaj/tachyon/issues/75)).
- **Measure Turkey yourself:** the README does not list it among countries enriched with an official register.
- **Not live data:** new streets do not appear immediately in weekly packages.
- **Missing source data means missing results;** a fast server cannot fix a wrong house number.
- **Speed and accuracy figures are the developer's:** test your own search patterns.
- **Regional gaps keep appearing:** separate fixes cover Asia, Africa, the Americas and Oceania. Do not decide outside Europe without your own examples.
- **Batch rows can shift:** quote marks inside an unquoted cell may mix rows; PR #95 repairs this. Clean such CSV first.
- **A business and address may compete:** whether a cafe or its building should come first in reverse search is still discussed (#90).
- **The file is read-only:** you cannot instantly add a house reported by a user; update the source and build again.

## Repo health
- **Data as of 2026-12-30:** Stars: **471** · Forks: **46** · Open issues/PRs: **9** · Last commit: [2026-12-28](https://github.com/marselnenaj/tachyon/commit/8c748cbcd9f5f9f60941b860e60aa7f66d775d61) · Latest release: [v0.2.20](https://github.com/marselnenaj/tachyon/releases/tag/v0.2.20) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/marselnenaj/tachyon)
- Assessment (2026-12-30): **active** — opened on December 9, 2026, now at 0.2.20. Regional address fixes continue. The documentation and reports were reviewed; Turkish data was not tested.

## Best practices
- **Scenario:** Turkey pilot → **How to use:** Prepare at least 200 real examples with neighborhood, street, building and door number, and count errors by province.
- **Scenario:** Moving from Photon → **How to use:** Send the same queries to both and compare the first three results and house numbers.
- **Scenario:** Delivery → **How to use:** Ask the user to confirm a house-level match on the map.
- **Scenario:** Data age → **How to use:** Track each file's date from setup records. Check old weekly data when a newly built area fails.
- **Scenario:** Local spelling → **How to use:** Try abbreviations and missing accents for the same address. Do not measure only perfect full addresses.
- **Scenario:** Scoring → **How to use:** Count city, street and house levels separately. A right street with a wrong number should need user confirmation, not count as full success.
- **Scenario:** Safe release → **How to use:** Keep the server local behind HTTPS and request limits. Addresses may be personal data, so do not store full searches in logs.
- **Scenario:** Backup path → **How to use:** Do not block a form when results are empty. Let people choose a map point and type their address.
- **Scenario:** Capacity → **How to use:** Run ten minutes of typing suggestions on your machine before buying from README numbers. Record memory and slowest answers.

## Alternatives
- **Photon** — If Java/OpenSearch is fine and you want the original API.
- **Nominatim** — If you want a more established OpenStreetMap address search.
- **Google Maps API** — If you prefer a paid, managed service with wide coverage.
- **Pelias** — If a team will combine several data sources with its own rules.
- **LocationIQ** — If you want a ready Nominatim-like service without managing a server.

## Verdict summary
- ✅ **Use:** If you can run address search on your own server with few resources and test it for your country.
- ❌ **Skip:** If you need proven Turkish house numbers from day one, live map updates or a service guarantee.
