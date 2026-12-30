# proof-of-humanity — An experimental Web4 platform for exploring archives and writing activity

**Repo:** https://github.com/soflomart/proof-of-humanity · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
Proof of Humanity is the Web4 experiment that searches the web from before AI text became common. It shows archived pages through November 29, 2022. For new writing, it uses typing rhythm to estimate whether a person wrote the text. The live site is a first version of a planned protocol.

## Use cases
- Find an old website by year.
- Search sources from before 2022 ended.
- Study human checks based on typing rhythm.
- Try a design for blocking bots.

## Pros
- **Uses real archives:** Internet Archive, Wikipedia, Hacker News and Stack Exchange are connected.
- **Dates are visible:** a top bar says which day the opened page comes from.
- **Typed letters are not recorded:** it says the check collects only key timing.
- **Beta limits are open:** a table separates today's product from the planned protocol.

## Cons
- **It does not prove humanity:** eight taps stop simple scripts, not a determined attacker.
- **It may reject real writers:** screen readers, dictation or different typing habits may affect scores.
- **There is no full-text search:** the Web tab searches site names and descriptions.
- **The archive is imperfect:** pages may take 3–10 seconds, and links inside may lead beyond 2022.
- **Code changed on one day only:** main shows no maintenance since December 14.

## Repo health
- **Data as of 2026-12-30:** Stars: **21** · Forks: **2** · Open issues/PRs: **6** · Last commit: [2026-12-14](https://github.com/soflomart/proof-of-humanity/commit/94ed202b7b518b77e178481900e6085fc6f6d987) · Latest release: none · Last push: 2026-12-21 · Archived: no · [GitHub](https://github.com/soflomart/proof-of-humanity)
- Assessment (2026-12-30): **quiet** — opened on December 14, 2026 and last changed the same day, with no formal release. The documentation was reviewed; the human test was not taken.

## Best practices
- **Scenario:** Old source → **How to use:** Note the date in the top bar and verify the address in the Wayback Machine.
- **Scenario:** Your site → **How to use:** Do not block on the score alone; leave a way to appeal to a person.
- **Scenario:** Accessibility → **How to use:** Test separately with keyboard, dictation and screen reader users.

## Alternatives
- **Wayback Machine** — If you want the full archive history of one address.
- **Cloudflare Turnstile** — If reducing simple bots and form spam is enough.
- **WebAuthn** — If you need to verify an account owner, not humanity.

## Verdict summary
- ✅ **Use:** If you want to browse the old web or study limits of typing-rhythm checks.
- ❌ **Skip:** If you will make final decisions about identity, exams or authorship.
