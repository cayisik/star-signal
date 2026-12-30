# Clan-Radar — Family location sharing through Home Assistant

**Repo:** https://github.com/hurrell87/Clan-Radar · **Language:** Python · **License:** AGPL-3.0

## What does it do?
Clan Radar is a private map integration that shows family locations on your Home Assistant server. iPhones and Android phones send locations through OwnTracks. See where people are, when they arrived home, their route and whether a phone is online. Optional alerts and an "Are you OK?" question after a sudden stop are available.

## Use cases
- Receive an arrival notice.
- Review a trip made together.
- Tell a dead phone from lost signal.
- Put different phone brands on one family map.

## Pros
- **Main history stays at home:** no separate Clan Radar account.
- **OwnTracks encryption** and place alerts per person.
- **Signal gaps are saved:** a phone can send its missing path later.
- **iPhone and Android** on one map; the source is AGPL-3.0.

## Cons
- **Consent is essential:** secretly tracking a partner, child or older person is unsafe and wrong; discuss who can see history.
- **Not an emergency service:** a sudden stop does not mean a crash, and delivery is not guaranteed.
- **Some map services are outside;** do not assume every location stays home.
- **A startup failure affects a large setup:** processing 30 days of history can prevent loading ([#223](https://github.com/hurrell87/Clan-Radar/issues/223)).
- **Updates can be risky:** a full backup is required before moving from 0.9.1 or older.

## Repo health
- **Data as of 2026-12-30:** Stars: **262** · Forks: **35** · Open issues/PRs: **6** · Last commit: [2026-12-30](https://github.com/hurrell87/Clan-Radar/commit/344fbec189528ab0f310374bce6515ad32cd7eeb) · Latest release: [v0.9.8.22](https://github.com/hurrell87/Clan-Radar/releases/tag/v0.9.8.22) (2026-12-28) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/hurrell87/Clan-Radar)
- Assessment (2026-12-30): **very active** — opened on December 10, 2026, with 0.9.8.22 released. The documentation and reports were reviewed; no location system was installed.

## Best practices
- **Scenario:** Family decision → **How to use:** Write who sees what and for how long, and show everyone how to stop sharing.
- **Scenario:** Trial → **How to use:** Walk briefly with a locked phone and check the last update, not only the dot.
- **Scenario:** Update → **How to use:** Confirm that you can restore a Home Assistant backup before updating.

## Alternatives
- **Home Assistant Companion** — If a simple arrival automation is enough.
- **Apple Find My** — If the whole family uses Apple devices.
- **Google Maps location sharing** — If you want temporary sharing without a server.

## Verdict summary
- ✅ **Use:** If the family clearly agrees, backs up Home Assistant and wants to manage its location history.
- ❌ **Skip:** If you want secret tracking, certain crash alerts or a service without upkeep.
