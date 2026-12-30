# GetFoss — a platform-based directory of open-source apps

**Repo:** https://github.com/nitheeshdr/getfoss · **Language:** TypeScript · **License:** MIT

## What does it do?
GetFoss is a catalog that lists open-source apps in a store-like view. It covers Android, iOS, Windows, macOS, Linux and web apps and gathers screenshots, licenses and releases from GitHub. The download button goes to the developer's own file; GetFoss hosts none. You can suggest an app or run the site's code yourself.

## Use cases
- Look for an open-source alternative to a paid app.
- See apps for several operating systems in one place.
- Make your own project easier to find.
- Shortlist apps from screenshots and release notes.
- Study how to build a similar catalog site.

## Pros
- **Browse without an account;** download links go straight to the publisher.
- **One search:** mobile, desktop and web are listed together.
- **It shows gaps:** a warning badge appears when a license or release is missing.
- **Install commands:** routes such as npm, brew and winget are taken from READMEs.
- **MIT licensed** and refreshed daily.

## Cons
- **Not a security approval:** GetFoss does not sign files, and an open-source label does not prove an app is harmless.
- **The platform is sometimes wrong:** an Alpine Linux file was reported as offered for Android ([#30](https://github.com/nitheeshdr/getfoss/issues/30)).
- **Small projects may be hidden:** the automatic catalog uses a star threshold.
- **Information can lag:** the catalog is daily and some details come from the outside service ecosyste.ms.
- **Not a package manager:** it does not update or remove apps in bulk.
- **A copied install command also carries risk;** do not run it without reading the source.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,300** · Forks: **76** · Open issues/PRs: **25** · Last commit: [2026-12-29](https://github.com/nitheeshdr/getfoss/commit/06e9511ae952ac0369a2fa10d96173313364a600) · Latest release: [v2.4.9](https://github.com/nitheeshdr/getfoss/releases/tag/v2.4.9) (2026-12-25) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/nitheeshdr/getfoss)
- Assessment (2026-12-30): **active** — opened on December 7, 2026, with releases and app suggestions arriving. The code and documentation were reviewed; the safety of listed apps was not assessed.

## Best practices
- **Scenario:** Choosing an app → **How to use:** Check the license, last commit, open security reports and publisher name on the original GitHub page.
- **Scenario:** Downloading → **How to use:** Confirm the operating system and processor in the file name and look for a signature and checksum.
- **Scenario:** Listing your project → **How to use:** Add a license, a clear release file, an icon and a platform topic.
- **Scenario:** Running your own site → **How to use:** Show community commands as plain text and test platform matching.

## Alternatives
- **F-Droid** — If you want reviewed packages and updates on Android.
- **Flathub** — If you will install and update Flatpaks from one place on Linux.
- **rustyard** — If you are looking specifically for desktop tools written in Rust.

## Verdict summary
- ✅ **Use:** If you want one starting point for discovering open-source apps on different platforms.
- ❌ **Skip:** If you expect security audits, automatic updates or a company-approved store.
