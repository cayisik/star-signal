# HowToLiveBetter — open-source life guide tailored to mainland China that documents 785 recommendations each with cost, benefit, evidence grade, and primary source

**Repo:** https://github.com/eternity4719/HowToLiveBetter · **Language:** HTML · **License:** CC-BY-4.0

## What does it do?
In Chinese "高性价比人生指南" (High Cost-Effectiveness Life Guide): 785 items across 35 chapters covering everything from longevity and disease prevention to emergencies, saving money to legal red lines, layoffs and workplace injuries to marriage and having children, going abroad to learning a trade. Every item follows the same template: cost (money/time/effort), plain-language summary, raw figures from the study, evidence grade (A/B/C), and source; sources are strictly journal papers and official documents, with no secondhand citations. Legal, health insurance, and social security items are written according to mainland China's active rules. In the author's own words, the book is not a to-do list but an à la carte menu: "picking one or two items is enough; I haven't done most of them myself either."

## Use cases
- For Chinese readers living/working in China: step-by-step checklists on topics like severance pay, health insurance, renting, marriage, and children — most items depend on Chinese institutions, documents, and timelines
- Quick check before a specific decision: opening the relevant chapter to see the numbers and sources for questions like "should I take this supplement", "should I co-sign a loan for a friend", or "do I know CPR"
- Family preparedness checklists: emergencies and first aid (chapters 13, 35), home medications (chapter 34), pre/post-birth paperwork for newborns, aging parents and wills (chapters 17, 25)
- Searching items in the book and querying via AI: the `skills/life-decision-guide` skill searches the book first in Claude Code, Codex, and DeepSeek Harness and answers with chapter/item numbers, refusing to fabricate if not found
- Anyone wanting to create a similar guide for another country: the uniform item template, evidence grading, and verification logs can be copied as a blueprint
- Offline reading and review: PDF/EPUB/single-file HTML and an Anki deck can be downloaded free from Releases; `selfcheck.html` tracks which items you haven't done yet

## Pros
- Evidence discipline: 2,710 primary source links (journal DOI/PubMed, WHO/CDC/official statistics), with each item's verification trail filed under `docs/核实记录/`; 90 items are flagged "disputed" alongside counter-evidence
- Cost transparency: every item answers "what does it cost, what does it return" without weighing all four returns on the same scale — lifespan, money, time/energy, and freedom are counted separately, and who benefits (yourself / spouse & close family / friend / stranger) is also specified
- Honest framing: the author does not hide AI-assisted writing (Claude Code badge in the README), explicitly states that the cost-effectiveness ranking is their own judgment (rated Class C by their own standard), and marks uncertain figures as "to be verified"
- A genuinely living book: launched September 7, 2026 and reached 79,800 stars in ~3.5 months, growing to 35 chapters and 785 items; GitHub Actions automatically rebuilds the EPUB/PDF/HTML/Anki bundle on every change
- Open license and wide derivative ecosystem: text is CC BY 4.0, code (browse page, epidemic tools, skill) is MIT; reader translations (English/Russian/etc.), reading sites, apps, and browser extensions are listed in the repo
- Non-preachy tone: its own rule is "stay calm, don't lecture, no exclamation marks"; its utilitarian prose reads more like a checklist than academic paper summaries

## Cons
- Language and jurisdiction lock-in is the biggest barrier: the main text is in Simplified Chinese and largely based on mainland Chinese law (labor law, insurance, residency, taxes, visas); for readers in Turkey, legal/social security items cannot be applied directly unless the underlying logic is rewritten against local rules. A Taiwanese magazine gave the same warning: take the logic behind the number, not the number itself, and adapt execution to local regulations
- Evidence grade does not mean certainty: Grade A covers both randomized trials and long-term observational cohorts; most percentages are relative risk (absolute risk is rarely given), many studies come from US/European populations where generalizing to Chinese/Turkish readers is a separate step. Even the authors note "A means the figure has a source, not that it is causal"
- Cost-effectiveness ranking is subjective: labels like "extremely worthwhile / worthwhile / general" reflect the author's judgment; a strongly evidenced item (e.g., an expensive vaccine) may rank low while an unverified but cheap item ranks high. Reading it as a single ranked list can distort your sense of proportion
- Does not replace medical or legal advice: the author repeatedly states "doctors, lawyers, and local authorities have the final word"; still, a 785-item list can tempt readers into making medication, supplement, or legal decisions on their own. The utilitarian framing (probability of benefit returning to you) reflects a value choice, not a scientific conclusion
- Single-author + AI maintenance risk: policy items (subsidy amounts, visa rules, lists, deadlines) go stale fast; item numbers shift with new additions, and old PDF copies age quickly. During its viral spread, reports emerged of people selling the free PDF and running announcement scams; readers can also confuse it with the separate "official" ebook edition on reading platforms (Guomai Culture, October 2026)
- Does not solve the "I know it, but I don't do it" problem: the author also admits not doing most of the inventory; the book is an information tool, not a habit-change tool

## Repo health
- Last commit: 2026-12-21 · Stars: **79,800** · Forks: **7,075** · Open issues: **15** · Latest release: **epub-latest** (published 2026-09-18, auto-updated EPUB/PDF/HTML/Anki bundle) · Created: 2026-09-07 · Not archived
- Assessment: active — launched September 7, 2026, 79,800 stars in ~3.5 months and fresh commit today (December 21, 2026); however, most stars came from outside GitHub (PDF virality on WeChat/Weibo/Xiaohongshu/Bilibili) and maintenance relies on a single author + Claude Code

## Best practices
- **If you live in China, before a specific decision:** Start on the online browse page filtering by cost "no money" and effort "none", then check the evidence grade and "who benefits" column; never mark an item 'done' without looking at the actual figure
- **If querying a specific question via AI:** Install the `life-decision-guide` skill (`~/.claude/skills/life-decision-guide/` in Claude Code, `~/.agents/skills/life-decision-guide/` in Codex/DeepSeek Harness) and verify the chapter/item citation in the answer; the skill must say "not found" when absent rather than inventing numbers
- **If adapting for Turkey:** Keep the item template (cost / plain summary / raw figure / evidence grade / source / caveat), but rewrite legal, SGK, and document items from scratch using local primary sources like Resmî Gazete/e-Devlet; do not translate Chinese amounts and deadlines verbatim
- **If building a family emergency plan:** Read chapter 13 (what to do first in an emergency) and chapter 35 (major disaster prep) together with chapter 34 on home medications, identify gaps using `selfcheck.html` and `docs/家庭应急装备清单.md`; then add your own city's official alert channels
- **Watch currency when sharing:** The PDF/EPUB changes daily, so don't distribute an old copy as the "latest version"; include the repo link and "CC BY 4.0, author: Liu Yuhang" attribution when sharing, and avoid scams selling paid PDFs

## Alternatives
- **geekan/HowToLiveLonger** — an older (2022) programmer-oriented predecessor focused solely on longevity and health; prefer this book when money/law/marriage topics are needed
- **Cochrane, WHO, and national official guidelines (Ministry of Health / SGK in Turkey)** — for medical decisions, rely on primary clinical guidelines and local law rather than this repo; this book is only a starting point to formulate questions
- **Community translations (English/Russian/etc. `其他语言.md`)** — a stopgap if you cannot read Chinese, though keep in mind translations lag behind and the authoritative text is Chinese
- **Guomai Culture official ebook edition (WeChat Reading)** — for those wanting a paid/platform edition; if dictionary and search features aren't needed, the free repo edition is more up to date

## Verdict summary
- ✅ **Use:** If you can read Chinese and especially live/work in China; if you want to see the evidence and cost first for a health, money, or legal question; or if you want to localize the same template for another country or use it as a reference book for an AI skill.
- ❌ **Skip:** If you are looking for a guide directly applicable to Turkish regulations; if you want to make medication, supplement, or legal decisions without seeing a doctor/lawyer; or if you mistake an old PDF copy for current or stress yourself out trying to "complete the entire list."
