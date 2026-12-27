# naimer-keyboard — Ten-key Mac keyboard that lets a local language model decode whole columns of letters from the home row

**Repo:** https://github.com/jackn11/naimer-keyboard · **Language:** Swift · **License:** NOASSERTION

## What does it do?
Naimer Keyboard lets you type with ten keys without leaving the home row (the middle row of the keyboard): each key stands for its whole column — a covers q/a/z, s covers w/s/x, and so on — and a language model (an AI that predicts likely text) running on your Mac works out from the line's context which words you meant. The model is Meta's Llama 3.2 1B converted to 8 bits, running entirely on the Mac; nothing you type leaves the computer. It is for English text on an Apple silicon (M1+) Mac with macOS 14 or later.

## Use cases
- Fast English typing without lifting your fingers: `ghd ajkdk gflsh` comes out as "the quick brown fox"
- Fixing words in the same line: earlier words can still change as you type on (up to 50 words back), and on a pause the whole line shows as the keyboard reads it
- Cycling to another reading: pressing both Shift keys and letting go together brings the next reading of the last word or the whole line
- Typing one-handed: after a few keys the keyboard switches to one hand, and each key of that half also stands for its mirror key (j or f, u or r), switching back when the other half is used
- Spelling people's names right: with your permission it reads the names in your contacts so it can spell them as you type
- Switching to 26 keys: tapping the right Option key three times quickly gives every letter its own key, as on any keyboard, and the keyboard then only corrects typos

## Pros
- Privacy that is genuinely local: nothing you type leaves your Mac, the 1.3 GB model runs on-device, and contact access is asked separately — the keyboard still works if you decline
- Fingers stay put: each of the ten keys covers one column, motion stays on the home row, and Space, Return, Backspace, digits and punctuation work as normal
- Context-aware decoding: the model sees the whole line and re-reads earlier words as you continue, so one wrong letter does not force you to delete the line
- Two ways to correct: press a letter's own key to type it exactly, or release both Shifts together for the next reading — which Shift you let go first decides whether the last word or the whole line changes
- One-hand and 26-key modes built in: a half layout while you learn, then the full keyboard; the menu-bar N (or a double-tap of right Option) turns it off and your keyboard works normally again
- Honest setup notes: the README states plainly that it is not notarized (Apple-approved), needs about 3 GB free (the model is 1.3 GB), and requires a U.S. or ABC layout

## Cons
- Single developer, very young: created December 17, 2026, v1.0.28 on December 23; one contributor and 109 stars — the v1.0.x line updates often, but continuity rests on one person
- License bars commercial use: the code is under the PolyForm Noncommercial License 1.0.0, the model under Meta's Llama 3.2 Community License, and the 136M Keystrokes dataset is non-commercial too (the gh label shows NOASSERTION)
- English and U.S. layout only: needs Apple silicon M1+, macOS 14+, and a U.S. or ABC keyboard layout; Turkish and other languages are not supported
- Unsigned, friction at install: macOS refuses the first open, you must choose "Open Anyway" under System Settings > Privacy & Security with your password, and the install takes a few minutes
- A learning curve: the column layout, the fine difference between the two Shift releases, and the automatic one-hand switch take practice; rare words and names stay open to misreadings
- The contacts permission is sensitive: spelling names right means reading your contacts, which on a work Mac can be a policy question even though declining still works

## Repo health
- **Data as of 2026-12-27:** Stars: **109** · Forks: **8** · Open issues: **2** · Last commit: [2026-12-23](https://github.com/jackn11/naimer-keyboard/commit/0a03dd61dddfb0fc904eed86ddadae7557d63f34) · Latest release: [v1.0.28](https://github.com/jackn11/naimer-keyboard/releases/tag/v1.0.28) (2026-12-23) · Last push: 2026-12-23 · Archived: no · [GitHub](https://github.com/jackn11/naimer-keyboard)
- Assessment (2026-12-27): **maintained** — created December 17 with v1.0.28 and the last commit on December 23; four quiet days is normal for a single-developer project, but there is no backup.

## Best practices
- **Scenario:** Getting used to it on day one → **How to use:** Start in 26-key mode (three quick taps of right Option) and watch only the typo correction; then try the ten-key mode on short sentences, practising the column layout and the two-Shift correction separately
- **Scenario:** A word comes out wrong → **How to use:** Instead of deleting, press both Shift keys together and let go at once; release the left Shift first for the last word's next reading, the right Shift first for the whole line's
- **Scenario:** Having to type one-handed → **How to use:** After a few keys the keyboard switches to one hand by itself and the other half joins in; pin a hand for good with `naimer-keyboard hand right` or `left`
- **Scenario:** Getting names spelled right → **How to use:** Decide the macOS contacts question deliberately; if you decline, type those names letter by letter with each letter's own key
- **Scenario:** Stuck at install → **How to use:** If macOS refuses the DMG, go to System Settings > Privacy & Security and choose "Open Anyway"; make sure about 3 GB is free (the model is 1.3 GB) and a U.S./ABC layout is selected

## Alternatives
- **Standard QWERTY plus macOS Dictation** — if speaking English on the same Mac is enough; you lose Naimer's privacy and touch-typing discipline, but there is nothing to learn
- **Colemak / Dvorak layouts** — if you want less finger travel while keeping a full key layout; there is no model decoding like Naimer's, and every letter keeps its own key
- **Karabiner-Elements key remapping** — if you want your own layout or one-hand mode everywhere in macOS; Naimer brings the ready model and correction flow, Karabiner only remaps
- **An ergonomic split external keyboard** — if physical comfort is the real problem; Naimer shrinks the layout in software to ten keys, but wrist support and key feel live in hardware

## Verdict summary
- ✅ **Use:** If you type English on an Apple silicon Mac, are willing to pay the learning time for ten-key home-row typing, and value that nothing leaves your Mac.
- ❌ **Skip:** If you need commercial use (PolyForm Noncommercial plus Llama terms); if you type Turkish or a non-U.S. layout; if you expect a signed installer; or if you would make this single-developer v1.0.x your work machine's only keyboard.
