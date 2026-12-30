# cat-cursor — a desktop toy for Mac and Windows that replaces the normal pointer with an animated cat (or fox or bunny), asking for no permissions and never going online

**Repo:** https://github.com/brocketdesign/cat-cursor · **Language:** Swift · **License:** none (unspecified)

## What does it do?
Cat Cursor replaces the system pointer on Mac (macOS 14+, Apple Silicon/Intel) and Windows 10/11 with an animated cat that runs after your mouse; there are also a fox, a bunny, 12 built-in characters and 6 Mac-only superheroes. Clicks, scrolling, purring and dizzy falls get soft sound effects, and when left alone the animal plays with a ball of yarn, a wind-up mouse, a feather or a plush fish. You can make your own character with colors, patterns, eyes, ears, tail, accessories, an emoji or your own picture; the app asks for no permissions, never goes online, and toggles with Control-Alt-Shift-C (Control-Option-Command-C on Mac).

**Repository layout.** Of 79 files in the [inspected Git tree](https://github.com/brocketdesign/cat-cursor/tree/320436985a25f86e9e4518ab54f4dce4d7f83117), 3 sit at the root. Leading directories by file count include `windows/` (21), `Sources/` (18) and `Sounds/` (11). The most frequent extensions under `windows/` account for 18 `.cs`, 1 `.csproj` and 1 `.manifest` files. There are 2 GitHub Actions definitions. See [.github/workflows/windows.yml](https://github.com/brocketdesign/cat-cursor/blob/320436985a25f86e9e4518ab54f4dce4d7f83117/.github/workflows/windows.yml) and [.github/workflows/languages.yml](https://github.com/brocketdesign/cat-cursor/blob/320436985a25f86e9e4518ab54f4dce4d7f83117/.github/workflows/languages.yml) for triggers and runner environments.

## Use cases
- Lightening up your everyday desktop: a cat chasing the mouse, click/scroll reactions and switchable sounds
- A personal cursor character: 12 characters, 6 superheroes (Mac for now), capes, suits and powers
- Play while you wait: leave the mouse alone for a few seconds and pick a toy for it to play with
- Making your own style: pattern, eyes, ears, tail and accessories, your own emoji or picture, or "Surprise me"
- Adding your own language: English, Chinese, French, Japanese and Spanish built in; create a new language/meow translation via "Create a language…"
- Sharing and presenting: a lively pointer that stands out in screen recordings, streams and tutorials

## Pros
- Privacy and lightness: no permissions asked, never goes online; quitting restores your normal arrow, and removal is just deleting the file
- Two platforms: Swift on Mac, C# on Windows; every change is built and tested on GitHub, and you can build it yourself with `./build.sh`
- Rich, charming content: 12 characters, 6 superheroes on Mac (lightning, fire, ice, earthquakes, shadow smoke, stars), toys and a voice per animal
- Full personalization: edit from colors and patterns to accessories, use your own picture or emoji, and the app icons follow your choice
- Easy language contributions: translate a small text file and add it right away, with a documented sharing flow
- Free downloads: ready-made Mac and Windows zips on the releases page, nothing else to install

## Cons
- No license: GitHub lists no license, so the legal ground for copying and redistributing the code is unclear — risky for commercial or company use
- Very new and single-maintainer: created December 25, 2026, with 1 contributor; 63 open issues mean pace and fixes rest on one person
- Unsigned: first launch means "Open Anyway" on Mac and "More info → Run anyway" past SmartScreen on Windows (no paid developer account/certificate)
- Windows is less tested: the README says so plainly, and the superheroes are Mac-only for now
- Not a productivity tool: it is a toy that can distract, and sounds/toys will not suit everyone
- Young release discipline: v1.4 arrived in two days, and there is no auto-update — you download new versions by hand

## Repo health
- **Data as of 2026-12-27:** Stars: **1050** · Forks: **196** · Open issues: **63** · Last commit: [2026-12-26](https://github.com/brocketdesign/cat-cursor/commit/320436985a25f86e9e4518ab54f4dce4d7f83117) · Latest release: [v1.4](https://github.com/brocketdesign/cat-cursor/releases/tag/v1.4) (2026-12-26) · Last push: 2026-12-26 · Archived: no · [GitHub](https://github.com/brocketdesign/cat-cursor)
- Assessment (2026-12-27): **active but very young** — created December 25, v1.4 released December 26 with the last commit the same day; with one contributor and no license, maintenance risk is high.

## Best practices
- **Scenario:** Getting past the first-launch security warning → **How to use:** Unzip it, then click **Open Anyway** under **System Settings > Privacy & Security** on Mac, or **More info > Run anyway** on Windows; you do this only once, then toggle the app from its tray/menu icon
- **Scenario:** Using it at work without bothering anyone → **How to use:** Turn sounds off in the app-icon menu, lower the volume in the **Cursor** tab, set the toy to "nothing," and turn it off instantly with Control-Alt-Shift-C
- **Scenario:** Making your own character or language → **How to use:** Change colors/patterns or upload your own picture; for language, use **Create a language…** from the speech bubble, translate the small text file and add it with **Add a language…**
- **Scenario:** Removing it → **How to use:** Quit from the tray icon and delete the file; nothing else remains and your normal pointer returns

**Worked example.** Compare the paw tip with actual clicks on small targets. Repeat across display scales and check text selection and resize cues.

Related source — [Languages/check.py](https://github.com/brocketdesign/cat-cursor/blob/320436985a25f86e9e4518ab54f4dce4d7f83117/Languages/check.py).

## Alternatives
- **Cursor-customization apps such as Cursorful/Cursor Lab** — if you only want pointer shape/color changes with a mature product behind them; animated cats and toys are not part of those
- **Pointer-effect tools such as click highlighters** — if presentation-focused effects like click rings come first
- **Loading your own .cur/.ani themes through the OS** — if you want only a new look with zero extra-app risk

## Verdict summary
- ✅ **Use:** If you want to liven up a Mac or Windows desktop, make your own cute character/pointer, or brighten your screen recordings — as a lightweight, offline toy that asks for no permissions.
- ❌ **Skip:** If you would install this license-free, unsigned, single-maintainer two-day-old build on a company or critical machine; if you expect superhero features on Windows; or if you need a plain pointer that never distracts.
