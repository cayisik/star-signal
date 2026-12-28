# slop-sans-extension — Chrome and Firefox extension that underlines AI clichés in red on every web page

**Repo:** https://github.com/NousResearch/slop-sans-extension · **Language:** JavaScript · **License:** NOASSERTION

## What does it do?
Slop Sans Everywhere shows every web page in your browser in the Slop Sans typeface (font — letter shapes), and puts a red squiggle under stock phrases common in AI text ("In today's fast-paced world," "game changer," "I hope this helps"). It works on ordinary pages, in text boxes as you type, and in Google Docs and Sheets; from the toolbar button you can turn it on everywhere or for one site. An underlined phrase is not proof of AI authorship — it only shames sentences that match a cliché list.

## Use cases
- Reviewing writing: open an article, post or email in the browser and catch cliché sentences by eye
- Checking your own drafts: see the squiggle appear in the text box while you type
- Working in Google Docs or Sheets: text is redrawn on the canvas (the surface the app draws on) so the marks appear there too
- Turning it off per site: if one page looks broken, switch it off for that site and leave it on elsewhere
- Testing against Wikipedia's "Signs of AI writing" page: verifying the extension works using the list itself

## Pros
- Simple to run: download the package and choose "Load unpacked" in Chrome; toggling applies at once with no reload (except Docs/Sheets, where the tab reloads itself)
- Clean privacy: no server, no network requests, nothing collected; the browser's "read and change data on all websites" warning is needed to change the font, and your choices stay only in your browser
- Per-site control: alongside the global switch there is a separate on/off switch for the site you are on, so one broken site can be excluded immediately
- Maths, code editors and terminals keep their own fonts; common icon classes are skipped, so interface icons do not turn into stray text
- The code is MIT-licensed; the font files keep their own licenses (SIL OFL, EcoGPT attribution) — the NOASSERTION label notwithstanding, the README clearly allows use
- Honest about slowdowns: a 16,500-word page took 1 to 2 seconds longer in their test, and that is stated rather than hidden

## Cons
- Not in any store, manual install: Chrome needs Developer mode and "Load unpacked"; in Firefox the unsigned add-on vanishes when the browser quits and must be loaded again every time
- Not proof: a squiggle only matches a phrase list, and real people use the same phrases; phrases that wrap onto the next line can be missed or only partly marked
- Easily confused with spellcheck: Chrome's own red squiggle looks the same, so telling the extension's marks from the browser's is hard while typing
- Very young, small team: created December 23, 2026, v1.0.2 on December 24; 3 contributors and 116 stars, with only two browsers and some pages tested (Discord chat and Word Online untested)
- Browser only: desktop Word and the Discord app are unaffected, and custom icon fonts can appear as text when a site hides its stylesheet or adds rules through JavaScript
- Docs/Sheets layout shifts: line and page breaks differ on your screen (other people's view does not change, but yours no longer matches the shared layout)

## Repo health
- **Data as of 2026-12-27:** Stars: **116** · Forks: **11** · Open issues: **1** · Last commit: [2026-12-24](https://github.com/NousResearch/slop-sans-extension/commit/c857763e1228c43c74fa38e18805bcdee7f2865c) · Latest release: [v1.0.2](https://github.com/NousResearch/slop-sans-extension/releases/tag/v1.0.2) (2026-12-24) · Last push: 2026-12-24 · Archived: no · [GitHub](https://github.com/NousResearch/slop-sans-extension)
- Assessment (2026-12-27): **maintained** — created December 23 with v1.0.2 on December 24; no commits in the last three days but only one open issue, quiet rather than abandoned.

## Best practices
- **Scenario:** Verifying the first install → **How to use:** Put the folder somewhere permanent, then in Chrome 119+ open `chrome://extensions`, enable Developer mode and choose Load unpacked; confirm both the font change and the red squiggles on Wikipedia's "Signs of AI writing" page
- **Scenario:** A site looks broken → **How to use:** Use the toolbar button to turn the extension off for that site and reload; try the per-site switch before assuming the site itself is at fault
- **Scenario:** It keeps disappearing in Firefox → **How to use:** Treat it as temporary, since an unsigned add-on is removed on quit; reload `manifest.json` from `about:debugging#/runtime/this-firefox` each session
- **Scenario:** Deciding whether a phrase really is a cliché → **How to use:** Do not treat the squiggle as evidence; read the phrase in context and make the sentence concrete instead of deleting it because it is on the list
- **Scenario:** Nothing happens on a local file → **How to use:** Open the extension's Details and turn on "Allow access to file URLs"; Chrome's own pages and the Web Store are off-limits to extensions by design

## Alternatives
- **The Slop Sans font itself (context-dot-dev/slopsans)** — if you want the same squiggles in your own documents without an extension; it does not repaint every page in the browser, so it only marks documents you prepare
- **Wikipedia's "Signs of AI writing" list** — if checking one text by hand is enough; this list is also the extension's source, but it draws no automatic squiggles
- **LanguageTool / writing assistants** — if you want grammar and suggestions; Slop Sans targets cliché phrasing, while those tools correct generally but do not flag the "AI flavour"
- **The browser's built-in spellcheck** — if all you need is misspellings marked; its squiggle is the same red, so switching the extension off removes the mix-up

## Verdict summary
- ✅ **Use:** If you want to catch cliché phrasing in your own and others' writing by eye, accept loading it by hand in Developer mode, and will treat the squiggle as a warning rather than proof.
- ❌ **Skip:** If you expect a one-click store install; if reloading the extension after every Firefox quit annoys you; if you need it in desktop apps; or if you would use the squiggle as an "AI wrote this" verdict.
