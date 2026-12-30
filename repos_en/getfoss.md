# GetFoss — a platform-based directory of open-source apps

**Repo:** https://github.com/nitheeshdr/getfoss · **Language:** TypeScript · **License:** MIT

## What does it do?
GetFoss is a catalog that lists open-source apps in a store-like view. It covers Android, iOS, Windows, macOS, Linux and web apps and gathers screenshots, licenses and releases from GitHub. The download button goes to the developer's own file; GetFoss hosts none. You can suggest an app or run the site's code yourself.

The site uses two data paths. A daily GitHub Action collects app lists, icons and releases into `catalog.json`. Visitor pages open from this prepared file; searches outside it use ecosyste.ms. This avoids spending GitHub limits for every visitor, but the two sources may update at different times.

Automatic listing needs a license, downloadable release and platform label. A project below the star limit can be reviewed after a request. This step is not a code security audit.

Administration covers more than adding apps: it can feature, hide and review submissions, and shows visits. If you build a catalog, decide early who has these rights and how to undo a mistaken hide.

## Use cases
- Look for an open-source alternative to a paid app.
- See apps for several operating systems in one place.
- Make your own project easier to find.
- Shortlist apps from screenshots and release notes.
- Study how to build a similar catalog site.
- Find phone and computer alternatives to a paid mobile app together.
- Check whether your release files have clear names.
- Build an open source app list for a small community.

## Pros
- **Browse without an account;** download links go straight to the publisher.
- **One search:** mobile, desktop and web are listed together.
- **It shows gaps:** a warning badge appears when a license or release is missing.
- **Install commands:** routes such as npm, brew and winget are taken from READMEs.
- **MIT licensed** and refreshed daily.
- **Platform files are separated:** users can see a download for their system without searching a full release list.
- **Developer pages exist:** seeing other open source projects by one author helps discover an app family.
- **Missing facts are visible:** few stars, no license or no release become labels instead of being hidden.
- **The site uses few interface parts:** light and dark pages, search and administration do not require a large UI library.
- **One data file helps inspection:** pages use a prepared catalog, so you can separate a wrong app entry from a live search failure and find its changed line.

## Cons
- **Not a security approval:** GetFoss does not sign files, and an open-source label does not prove an app is harmless.
- **The platform is sometimes wrong:** an Alpine Linux file was reported as offered for Android ([#30](https://github.com/nitheeshdr/getfoss/issues/30)).
- **Small projects may be hidden:** the automatic catalog uses a star threshold.
- **Information can lag:** the catalog is daily and some details come from the outside service ecosyste.ms.
- **Not a package manager:** it does not update or remove apps in bulk.
- **A copied install command also carries risk;** do not run it without reading the source.
- **A download source can change:** deleting or renaming an old release may leave GetFoss with a broken link for a while.
- **Platform guesses need a person:** a wrong filename label can mix Android with Linux, and the wrong processor may stop an app opening.
- **Star rules hide small projects:** a well-maintained niche tool can appear lower than a new popular demo.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,300** · Forks: **76** · Open issues/PRs: **25** · Last commit: [2026-12-29](https://github.com/nitheeshdr/getfoss/commit/06e9511ae952ac0369a2fa10d96173313364a600) · Latest release: [v2.4.9](https://github.com/nitheeshdr/getfoss/releases/tag/v2.4.9) (2026-12-25) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/nitheeshdr/getfoss)
- Assessment (2026-12-30): **active** — opened on December 7, 2026, with releases and app suggestions arriving. The code and documentation were reviewed; the safety of listed apps was not assessed.

## Best practices
- **Scenario:** Choosing an app → **How to use:** Check the license, last commit, open security reports and publisher name on the original GitHub page.
- **Scenario:** Downloading → **How to use:** Confirm the operating system and processor in the file name and look for a signature and checksum.
- **Scenario:** Listing your project → **How to use:** Add a license, a clear release file, an icon and a platform topic.
- **Scenario:** Running your own site → **How to use:** Show community commands as plain text and test platform matching.
- **Scenario:** Choosing → **How to use:** Write license, latest release, open data-loss faults and developer page. Do not install based only on a screenshot.
- **Scenario:** Update check → **How to use:** Compare the displayed version with its GitHub date. Trust the original page when they differ.
- **Scenario:** Submitting a project → **How to use:** Use clear labels such as `windows-x64` and `macos-arm64`. Make sure the license file and image open.
- **Scenario:** Your own catalog → **How to use:** Do not run administration with one account only. Leave contacts for submissions, removals and wrong platform reports.
- **Scenario:** Safe first run → **How to use:** Use a separate user account for a new app. Note why it asks for network, camera or files and do not install several unfamiliar apps together.

## Alternatives
- **F-Droid** — If you want reviewed packages and updates on Android.
- **Flathub** — If you will install and update Flatpaks from one place on Linux.
- **rustyard** — If you are looking specifically for desktop tools written in Rust.
- **AlternativeTo** — If you want wider software suggestions than GitHub releases.
- **Homebrew** — If you want more organized setup and updates on Mac and Linux.

## Verdict summary
- ✅ **Use:** If you want one starting point for discovering open-source apps on different platforms.
- ❌ **Skip:** If you expect security audits, automatic updates or a company-approved store.
