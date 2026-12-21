# instagram-agent-skill — 13 Claude skills that write your Instagram account: 26-formula Reels hook scoring, timed beat sheet, caption linter, swipe research, and humanizer

**Repo:** https://github.com/Jakeschincariol/instagram-agent-skill · **Language:** Python · **License:** MIT

## What does it do?
13 skills installed in Claude Code (`/ig-reel`, `/ig-viral`, `/ig-caption` … `/ig-audit`) handle the writing workflows of an Instagram account: idea-to-Reels scripts, research on what actually works in your niche, captions, carousels, stories, profile scoring, weekly plans, comment/DM drafts, and post-publish analysis. None of them log into Instagram or publish anything; each skill outputs a copy-paste block and posting is up to you (the approval gate is by design). Five local Python tools run completely offline: hook scorer, beat timer, caption linter, humanizer pair, and swipe ranker. No API key, signup, or Instagram password is required.

## Use cases
- Reels: one idea → 3 candidates from 26 hook formulas, a scored winner, spoken + on-screen text, and a timed beat sheet (before filming).
- Niche research: a swipe file ranked by how many multiples above an account's own median a post performs; outlier proof rather than raw views.
- Captions: a box preview of the 125 characters visible before "… more" in the feed, a 5-hashtag limit (Meta reduced it from 30 to 5 on December 18, 2025), and search-term checks.
- Profile (12-item, 100-point rubric), weekly plan, carousels/stories, and a full week's output from a single long-form piece (`/ig-repurpose`).
- Drafts for commenting on others' posts, reply triage under your own posts, keyword DMs, and collaboration pitches.
- Post-mortems on your own past posts: deciding what to drop using metrics like sends per reach.
- Stripping machine fingerprints (em dashes, invisible characters, cliché phrases) from any draft before publishing.

## Pros
- **Actually works, genuinely offline:** 6 Python files (1,466 lines) use only the standard library with zero network calls. README examples reproduce verbatim (hook 85.6 STRONG, 9.6 WEAK + "dealbreaker" rationale).
- **Rare, honest benchmarking:** The author tested against 74 real short-form video hooks and put the negative finding right in the README: the scorer filters out bad hooks (AUC 0.83) but cannot separate hits from misses by the same creator (AUC 0.56; 0.50 is a coin flip). The formula classifier went from 8% to 49%, and says "don't know" on the rest.
- **ToS-respecting design:** `/ig-viral` is not scraping—it's human-paced reading in your own browser; none of the skills log into Instagram on your behalf. Why the official Content Publishing API cannot be bundled in a skill is clearly explained.
- **voice.md discipline:** Every skill reads `~/.claude/instagram/voice.md`; it never fabricates numbers—if there is no proof, the draft comes back with `{{your number}}`. A solid guardrail for spoken copy.
- **Concrete, cheap checks:** A 125-character visible-window box, flags for hooks over 3 seconds and beats over 4 seconds, and loop word-repetition checks—actionable lints rather than abstract advice.
- **Honest humanizer scope:** Automatically strips invisible Unicode characters and 154 cliché phrases; flags structural patterns requiring sentence-level rewrites (rule of three, "not just X, it's Y") instead of mangling them with regex. Explicitly notes that the local heuristic panel is not GPTZero etc.

## Cons
- **No maintenance:** The repo was created on September 13, 2026 with 2 commits on the same day and no pushes since (as of December 17); no releases/tags (v1.0.0 in plugin.json is manifest-only). Single contributor (bus factor 1), 67 open issues + 28 open PRs against 13,569 stars, with only 4 issues closed. Most of the tracker is noise ("Karan Bhai", "Telangana Create YouTube"…), but genuine fixes are also sitting unanswered.
- **Confirmed bugs on the main branch:** On lines containing paid partnerships (`@handle`), the humanizer sacrifices the handle to its slop dictionary—tested: `@iconic.example` → `@known.example`. Deleting a closing cliché leaves a dangling conjunction: "Stop scrolling and follow for more!" → "And!". The hashtag hint in the slop dictionary still says "LinkedIn stopped rewarding the wall" (copied from a sibling repo). Because `swipe.py` strips everything non-numeric, it reads Instagram's "1.2M / 48.3K" formatting as 12 / 483—silently breaking outlier ranking.
- **Installation path bug:** Four skills' instructions invoke bare `python3 hookscore.py …`; because Claude Code runs in the working directory rather than the skill folder, these commands fail to resolve in global/plugin installs (open PR #92 and issue #46). You have to run them with full paths; pasting a single SKILL.md into Claude chat also loses the five tools (as the README notes).
- **Hook score doesn't pick winners:** AUC 0.56 on the author's own data. Its value is cheaply killing weak hooks; choosing between two good candidates still comes down to your retention graph. The benchmark itself is from YouTube Shorts (74 hooks), not Instagram, and the evaluation script isn't in the repo—so it isn't reproducible.
- **No tests, docs go stale quickly:** No test files on the main branch (tests only exist in queued open PRs). By the author's own admission, the hashtag cap changed 30→5 while the repo was being written; platform numbers like the 125-character window will also go stale if Instagram changes them.
- **English-centric:** The 26 hook formulas, 154-phrase slop list, and scorer assume spoken English; for a Turkish creator, scores become meaningless unless `slop.json` and `hooks.json` are manually adapted.

## Repo health
- Last commit: **September 13, 2026** (`d03c56b`, 2 commits total) · Stars: **13,569** · Forks: **2,159** · Open issues/PRs: **95** (67 issues + 28 PRs) · Latest release: **none** (no GitHub releases/tags; plugin v1.0.0)
- Assessment: **dormant / one-shot release** — mature and honest content, but 3 months without maintenance or bug responses; 26 files (13 SKILL.md, 6 Python tools, hooks/rubric/slop JSONs), no tests on main branch

## Best practices
- **Scenario:** Initial setup → **How to use:** Copy `templates/voice.md` to `~/.claude/instagram/voice.md` and fill it in first (or feed 3 of your own Reels and say "write my voice.md"); don't leave the proof/numbers section blank, or every draft will come back with `{{your number}}`.
- **Scenario:** Pre-shoot hook selection → **How to use:** Run with full path: `python3 skills/ig-reel/hookscore.py hooks.txt`. If the top score is under 50, don't shoot—write new hooks; but don't pick between two ~80 candidates by score—let your retention judgment decide (AUC 0.56 warning).
- **Scenario:** Timing the script → **How to use:** `python3 skills/ig-reel/beats.py script.txt --target 30`; trim hooks over 3 seconds, split or visualize beats over 4 seconds, and repeat a word from the hook in the closing line (loop). Shooting shorter is usually right (the tool says so too).
- **Scenario:** Before publishing a caption → **How to use:** Check the WHAT THE FEED SHOWS box in the output of `python3 skills/ig-caption/caption.py caption.txt --keywords "…"`; if the first line gets cut mid-sentence at 125 characters, shorten the opening sentence, keep hashtags at 5, and leave a single CTA.
- **Scenario:** Niche research → **How to use:** Manually collect 10 accounts × 12 Reels within ~10× your own size at human pace, and enter plain integers in the TSV (don't write 1.2M—bug reads it as 12); run `swipe.py` and copy only the formulas of 3x+ outliers, not their videos. Repeat monthly.
- **Scenario:** After running the humanizer → **How to use:** Always read the output of `python3 skills/ig-human/humanize.py draft.txt --report`: edge-case bugs like a dangling "And!" or altered handles/disclosures can slip through; diff with `detect.py before.txt after.txt`, but don't treat the score as a guarantee—cleaned drafts still stayed FLAGGED in external testing.

## Alternatives
- **sergebulaev/instagram-skills** (~1,058★, MIT, active) — if you want Claude Code + Codex support or an option to publish via Publora (a third-party service); Jake's set is writing-only.
- **postzen-dev/instagram-agent-skill** (~119★) — the same set wired to PostZen; if you want actual publishing/comments/DMs/analytics, at the cost of requiring a service account + Business/Creator account.
- **Jakeschincariol/linkedin-agent-skill** (same author) — if your platform is LinkedIn; 21-formula hooks + the same humanizer pattern.
- **Meta Content Publishing API (official)** — if auto-publishing is truly required, this is the right path; requires a Meta developer app, linked Page, and app review—no skill can grant this for you.
- **Schedulers like Buffer / Later / Metricool** — if your job is only planning/scheduling, you don't need a writing skill; handle content creation separately.

## Verdict summary
- ✅ **Use:** You have Claude Code (paid plan), run a solo account producing Reels/captions, and want to kill weak hooks before filming along with beat/caption linting and swipe research. Worthwhile if you fill out voice.md and review every output yourself before posting.
- ❌ **Skip:** You expect an auto-posting/comment/DM bot, "guaranteed viral hooks," picking winners by score, active maintenance/releases, or ready-made Turkish formulas. 13.5k stars of hype; the main branch has been dormant for 3 months, and fixes in PRs (paths, disclosure, number parsing) haven't been merged yet.
