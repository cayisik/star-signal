# Clan-Radar — Family location sharing through Home Assistant

**Repo:** https://github.com/hurrell87/Clan-Radar · **Language:** Python · **License:** AGPL-3.0

## What does it do?
Clan Radar is a private map integration that shows family locations on your Home Assistant server. iPhones and Android phones send locations through OwnTracks. See where people are, when they arrived home, their route and whether a phone is online. Optional alerts and an "Are you OK?" question after a sudden stop are available.

OwnTracks on a phone encrypts location and sends it to Home Assistant. Clan Radar turns it into a map, trips and alerts. If a phone goes quiet, it checks the last battery reading to guess whether signal or power ended. This remains a guess and does not prove someone is safe.

Each sign-in may see different people. Children can be tracked without changing settings or receiving parent safety alerts. As children grow, families should discuss these rules again rather than set them once for years.

## Use cases
- Receive an arrival notice.
- Review a trip made together.
- Tell a dead phone from lost signal.
- Put different phone brands on one family map.
- See arrival at a meeting point on a school trip.
- Give separate homes to relatives living apart.
- Fill in a mountain section after signal returns.

## Pros
- **Main history stays at home:** no separate Clan Radar account.
- **OwnTracks encryption** and place alerts per person.
- **Signal gaps are saved:** a phone can send its missing path later.
- **iPhone and Android** on one map; the source is AGPL-3.0.
- **Stop-and-go traffic is considered:** a short stop does not immediately become walking or arrival.
- **Home distance follows roads:** it avoids calling someone across a river two minutes away.
- **Alerts can happen once:** a rule for today's school arrival need not become permanent.
- **Outside services are listed:** you can see which map feature sends data, checking the limits of a private setup.

## Cons
- **Consent is essential:** secretly tracking a partner, child or older person is unsafe and wrong; discuss who can see history.
- **Not an emergency service:** a sudden stop does not mean a crash, and delivery is not guaranteed.
- **Some map services are outside;** do not assume every location stays home.
- **A startup failure affects a large setup:** processing 30 days of history can prevent loading ([#223](https://github.com/hurrell87/Clan-Radar/issues/223)).
- **Updates can be risky:** a full backup is required before moving from 0.9.1 or older.
- **Location history is sensitive:** school, work, medical and visit habits gather in one place. A stolen Home Assistant password affects more than lights.
- **Battery trades with frequency:** walking points or a request every 15 minutes can drain a phone faster.
- **Someone must maintain it:** updates, outside access, backup or OwnTracks faults stop the family map too.
- **False alarms can hurt trust:** agree that signal loss or hard braking is not a reason for accusation or panic.

## Repo health
- **Data as of 2026-12-30:** Stars: **262** · Forks: **35** · Open issues/PRs: **6** · Last commit: [2026-12-30](https://github.com/hurrell87/Clan-Radar/commit/344fbec189528ab0f310374bce6515ad32cd7eeb) · Latest release: [v0.9.8.22](https://github.com/hurrell87/Clan-Radar/releases/tag/v0.9.8.22) (2026-12-28) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/hurrell87/Clan-Radar)
- Assessment (2026-12-30): **very active** — opened on December 10, 2026, with 0.9.8.22 released. The documentation and reports were reviewed; no location system was installed.

## Best practices
- **Scenario:** Family decision → **How to use:** Write who sees what and for how long, and show everyone how to stop sharing.
- **Scenario:** Trial → **How to use:** Walk briefly with a locked phone and check the last update, not only the dot.
- **Scenario:** Update → **How to use:** Confirm that you can restore a Home Assistant backup before updating.
- **Scenario:** Consent talk → **How to use:** Open the screen together before setup. Decide who sees it, how long history stays and how sharing stops; revisit with a child's age.
- **Scenario:** Permission test → **How to use:** Sign in as every family member. A correct administrator view does not show what an ordinary user sees.
- **Scenario:** Accuracy → **How to use:** Make a short trip to school and a shop. Compare arrival with a real clock and allow for delay in alerts.
- **Scenario:** Crash alert → **How to use:** Use a test while parked and send only a trial message. Tell everyone it does not replace emergency services.
- **Scenario:** Record length → **How to use:** Keep less than 30 days if possible. Watch database size and the startup issue in #223 on larger systems.
- **Scenario:** Leaving → **How to use:** Remove phone link, old records and account access together when someone withdraws. Hiding a map icon is not enough.

## Alternatives
- **Home Assistant Companion** — If a simple arrival automation is enough.
- **Apple Find My** — If the whole family uses Apple devices.
- **Google Maps location sharing** — If you want temporary sharing without a server.
- **Traccar** — If you will manage vehicle or device tracking on your server rather than family sharing.
- **Life360** — If you want a commercial family app without server care and accept its data terms.

## Verdict summary
- ✅ **Use:** If the family clearly agrees, backs up Home Assistant and wants to manage its location history.
- ❌ **Skip:** If you want secret tracking, certain crash alerts or a service without upkeep.
