# proof-of-humanity — An experimental Web4 platform for exploring archives and writing activity

**Repo:** https://github.com/soflomart/proof-of-humanity · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
Proof of Humanity is the Web4 experiment that searches the web from before AI text became common. It shows archived pages through November 29, 2022. For new writing, it uses typing rhythm to estimate whether a person wrote the text. The live site is a first version of a planned protocol.

The working site joins two ideas. It searches pages captured before 29 November 2022 and scores new writing by typing rhythm. An archive date comes from a capture record; a human score is only a guess. Do not trust these two results equally.

Your first search asks for eight taps. The server studies the gaps and gives a random name for 12 hours. New writing also uses pauses, corrections and key timing. Pasted text may be refused, including text a real person wrote in another program.

Results come from several places: Internet Archive's site index, Wikipedia history, Hacker News and Stack Exchange. A link inside an old page may still open something newer. For research, record the capture day in the top bar for every page, not only the site name.

## Use cases
- Find an old website by year.
- Search sources from before 2022 ended.
- Study human checks based on typing rhythm.
- Try a design for blocking bots.
- Compare one website between 1996 and 2022.
- Find discussions and encyclopedia pages from before ChatGPT.
- Study a system that sends 403 to AI crawlers.

## Pros
- **Uses real archives:** Internet Archive, Wikipedia, Hacker News and Stack Exchange are connected.
- **Dates are visible:** a top bar says which day the opened page comes from.
- **Typed letters are not recorded:** it says the check collects only key timing.
- **Beta limits are open:** a table separates today's product from the planned protocol.
- **It looks for a useful capture:** a page with content is preferred over an empty or parked page before the date.
- **No account or face scan is needed:** the beta starts with a temporary name, without email, fingerprint or camera.
- **The server scores again:** it reads raw timing instead of trusting a browser that says "human".
- **Design papers are open:** threats, architecture and planned rules sit beside code, so missing parts can be studied.

## Cons
- **It does not prove humanity:** eight taps stop simple scripts, not a determined attacker.
- **It may reject real writers:** screen readers, dictation or different typing habits may affect scores.
- **There is no full-text search:** the Web tab searches site names and descriptions.
- **The archive is imperfect:** pages may take 3–10 seconds, and links inside may lead beyond 2022.
- **Code changed on one day only:** main shows no maintenance since December 14.
- **Typing time may be personal data:** letters are not taken, but a person's rhythm might match other records. Check storage time.
- **Browser names are not enough:** a bot calling itself ordinary Chrome may try to pass the 403 block.
- **Before 2022 was not all human:** automatic translation, spam and generated text already existed.

## Repo health
- **Data as of 2026-12-30:** Stars: **21** · Forks: **2** · Open issues/PRs: **6** · Last commit: [2026-12-14](https://github.com/soflomart/proof-of-humanity/commit/94ed202b7b518b77e178481900e6085fc6f6d987) · Latest release: none · Last push: 2026-12-21 · Archived: no · [GitHub](https://github.com/soflomart/proof-of-humanity)
- Assessment (2026-12-30): **quiet** — opened on December 14, 2026 and last changed the same day, with no formal release. The documentation was reviewed; the human test was not taken.

## Best practices
- **Scenario:** Old source → **How to use:** Note the date in the top bar and verify the address in the Wayback Machine.
- **Scenario:** Your site → **How to use:** Do not block on the score alone; leave a way to appeal to a person.
- **Scenario:** Accessibility → **How to use:** Test separately with keyboard, dictation and screen reader users.
- **Scenario:** Old page → **How to use:** Save title, capture time and original address. A capture date is not always the date something was first published.
- **Scenario:** Checking facts → **How to use:** Find the claim in another archive or book. Age does not make information correct.
- **Scenario:** Human test → **How to use:** Let one person try phone, external and screen keyboards. Avoid one limit if scores differ greatly.
- **Scenario:** Pasting → **How to use:** Bring your own words from another editor. Offer review if the real writer is blocked.
- **Scenario:** Privacy → **How to use:** Check code for how long timing, names and posts remain. Do not keep raw records your site does not need.
- **Scenario:** Publishing → **How to use:** Say "typing rhythm estimate", not "human proof". Explain possible mistakes and offer another check.
- **Scenario:** Testing a block → **How to use:** If your site copies this rule, test Googlebot, backup tools and accessibility services separately. A broad bot ban may cut wanted search traffic.
- **Scenario:** Reading the project → **How to use:** Do not treat a planned protocol as working. Open the code named in the beta table and check that the function exists.
- **Scenario:** Short writing → **How to use:** Do not judge a few words by rhythm. Use a score only to ask for review, never as punishment or an exam grade.

## Alternatives
- **Wayback Machine** — If you want the full archive history of one address.
- **Cloudflare Turnstile** — If reducing simple bots and form spam is enough.
- **WebAuthn** — If you need to verify an account owner, not humanity.
- **Perma.cc** — If research or court work needs a lasting copy of a link.
- **ALTCHA** — If you want open-source form protection without asking for identity.

## Verdict summary
- ✅ **Use:** If you want to browse the old web or study limits of typing-rhythm checks.
- ❌ **Skip:** If you will make final decisions about identity, exams or authorship.
