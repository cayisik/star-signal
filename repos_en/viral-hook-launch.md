# viral-hook-launch — an agent skill that turns one website link into a 7-second launch video

**Repo:** https://github.com/atharvamhaske/viral-hook-launch · **Language:** TypeScript · **License:** MIT (for the code; the Meadows and gofunc names, logos and artwork in examples are not covered)

## What does it do?
viral-hook-launch is an agent skill (skill — a ready-made work recipe added to an agent) that takes a website link and turns it into a roughly 7-second launch video (launch video — a product introduction film) at 1920×1080 and 60 fps. The logo stays dead centre; thirty scenes cut around it, very fast at first and then slower, until the name lands. The skill reads your name, logo, brand colour, fonts, headline and screenshots from the site; without an agent it can also be run by hand with the `brand` and `render` steps (Remotion — React-based video production).

## Use cases
- A product launch hook: give the prompt "make a viral hook launch video for https://your-site.com" and receive `out/hook.mp4`
- Manual production without an agent: copy the `skills/viral-hook-launch/film` folder, run `npm run brand -- <site>`, fix `src/brand.json`, then `npm run render` and `npm run sheet` for a check sheet
- Correcting brand findings by hand: edit the words, the `palette` and the fonts in `src/brand.json`, which holds everything found
- A social post: one silent, fast-cut 7-second film for X, submittable to the gallery at viralhooklaunch.lol
- A template for your own product: study the format in the two hand-made examples (Meadows, gofunc), which are the same film rebuilt as a skill

## Pros
- One link, whole pipeline: install with `npx skills add atharvamhaske/viral-hook-launch` and give the prompt; the brand is read, words are written from your own copy, the film is rendered and every scene is checked
- Brand-aware output: the logo comes from the navbar or else the site icon and is recoloured to stay readable on light, dark and brand colour; colour is the strongest one on buttons and headings, and fonts plus phone/laptop screens come from the site
- Correctable intermediate product: everything lives in `src/brand.json`; on an unusual site the guesses can be wrong, but words and palette are editable by hand
- A no-agent path exists: run the `film` folder by hand on Node 22.18+; ffmpeg is only needed for the check sheet
- Examples and gallery proof: the Meadows and gofunc films ship as MP4 and GIF in the repo, and viralhooklaunch.lol shows a wall of films others made
- Small and focused: two contributors, TypeScript/JavaScript; one ready template and almost no learning curve

## Cons
- Very new and locked to one template: created December 23, 2026, with no release and 321 stars as of December 27; there is a single format (logo centre, thirty cuts) and no other narrative pattern
- Silent film, music rights on you: the film arrives silent and you add a file you have the rights to; the examples were cut to other people's sound, so no sound ships in the repo
- Photosensitivity risk: the first second cuts fast between light and dark, which can harm people sensitive to flashing; say so when you post it
- Brand extraction can guess wrong: on unusual sites the logo, colour, fonts and screens may be misread; fixing `brand.json` is mandatory
- Remotion licence boundary: Remotion is free for individuals and small companies; larger companies need a licence — that cost and condition sit outside viral-hook-launch
- Only for products you own: logos, fonts and screenshots belong to their owners; making a film for someone else's brand is unlicensed use (the examples are outside this cover)

## Repo health
- **Data as of 2026-12-27:** Stars: **321** · Forks: **21** · Open issues: **1** · Last commit: [2026-12-27](https://github.com/atharvamhaske/viral-hook-launch/commit/ddb8051e5cc962a0d0f6da6c5d3304111debbfeb) · Latest release: none · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/atharvamhaske/viral-hook-launch)
- Assessment (2026-12-27): **active** — created December 23 with commits and pushes on December 27 itself and 321 stars gathered; but no release and a single template limit the maturity claim.

## Best practices
- **Scenario:** First production with an agent → **How to use:** Install with `npx skills add atharvamhaske/viral-hook-launch`, say "make a viral hook launch video for https://your-site.com", and take the result as `out/hook.mp4`
- **Scenario:** Running it by hand without an agent → **How to use:** Copy the `film` folder, on Node 22.18+ run `npm install` and `npm run brand -- <site>`; fix the words in `src/brand.json`, then `npm run render` and `npm run sheet`
- **Scenario:** The brand was misread → **How to use:** Review the logo source, the strongest colour, the fonts and the `palette` in `src/brand.json`; the film uses only brand colour plus black and white
- **Scenario:** Adding sound → **How to use:** Add a sound file you hold the rights to yourself; the examples are silent — do not reuse other people's music
- **Scenario:** Posting with a warning → **How to use:** Add a flashing-sensitivity note to your post because the first second cuts fast between light and dark, and make films only for products you own

## Alternatives
- **Writing your own Remotion scenes** — if you want full control over every scene and timing; one ready template arrives here, and the Remotion licence condition still applies
- **Hand-made production (After Effects/Premiere)** — if you want full control including a brand film and music rights; speed and automation do not exist there, and the cost is far larger
- **HyperFrames / film-with-code tools** — if you want a general product-film narrative; one cut pattern (logo centre, thirty scenes) is ready here
- **Template social-video tools (Canva etc.)** — if you want fast variety by drag and drop; site-reading brand extraction and the 7-second cut order do not exist there

## Verdict summary
- ✅ **Use:** If you want, for your own product's site, to prompt an agent and receive a 7-second fast-cut launch film — accepting the `brand.json` correction step and adding your own sound to a silent film.
- ❌ **Skip:** If you expect different narratives and scene layouts (there is one template); if you would share a film cut to someone else's sound without clearing rights; if you will not pay the large-company Remotion licence; or if you would produce a brand film for someone else.
