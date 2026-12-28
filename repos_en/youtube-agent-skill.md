# youtube-agent-skill — 11 skills and 6 zero-dependency Python tools for Claude to run a YouTube channel

**Repo:** https://github.com/Jakeschincariol/youtube-agent-skill · **Language:** Python · **License:** MIT

## What does it do?
11 ready-made prompt skills installed into Claude (via Claude Code or the `/plugin` marketplace): they script a YouTube video by generating and scoring five hook candidates from 21 hook formulas, audit title and thumbnail text together as one package, extract an edit decision list and chapters from a transcript, read a YouTube Studio retention curve export to pinpoint the exact second viewers drop off, find Shorts inside long-form videos, and rank niche competitors not by channel size but by how many times they beat their own channel median. The six backing Python scripts use only the standard library—requiring no API keys, accounts, or integrations. It never publishes anything itself, ending instead by asking whether to "upload or revise."

## Use cases
- Turning a single idea into a script: `/yt-script` generates five hooks, scores them with `hookscore.py`, and writes the body with scene notes
- Co-designing title + thumbnail text and auditing for truncation, repetition, and vagueness with `/yt-package`
- Feeding a YouTube Studio retention curve CSV to `/yt-retention` to map first-15-second drop-off and cliff moments against the transcript
- Converting a raw transcript into a timecoded edit list for filler words, dead air, and repetition via `/yt-edit`
- Extracting Shorts candidates from a long video (`/yt-shorts`) and writing a fresh opening line for each
- Niche research: `/yt-viral` + `swipe.py` to rank videos by ratio to their own channel median; `/yt-comment`, `/yt-seo`, `/yt-chapters`, `/yt-plan`, and `/yt-audit` handle the remaining workflows

## Pros
- Zero dependencies and free: all 6 Python tools run with zero third-party packages, require no OAuth/API keys, and are MIT-licensed
- Easy installation: either copy under `~/.claude/skills/` or run `/plugin marketplace add Jakeschincariol/youtube-agent-skill` + `/plugin install youtube-agent`
- Honest about limits: the README explicitly states that `hookscore.py` is a heuristic calibrated on 74 real hooks, weak at separating hits from misses, that tags barely matter, and that no numbers are fabricated
- Not superficial—working code: `hooks.json` encodes 21 formulas with examples, failure modes, and regex patterns; every SKILL.md is written with output formats and a "publish" gate
- Personal voice profile: `templates/voice.md` injects constraints like "words you never use" across all skills

## Cons
- Looks like a one-off drop: the repo launched on September 16, 2026 with a single commit, and has had neither commits nor merged PRs since (as of December 21, 2026); almost all 175 open issues are spam/test titles
- No releases or maintenance guarantee: zero releases, 0 of 37 PRs merged; no sign bug reports will be fixed
- Star count may be misleading: 10,867 stars vs. 175 spam issues and 2,857 forks points more to a viral social wave (X/YouTube) than organic community adoption; issue #206 criticizes it as "AI-developed"
- Gap between claim and scope: `/yt-viral` does not fetch live YouTube data itself—it reads JSON collected by the user; the retention tool also depends on CSVs manually downloaded from Studio
- Tied to Claude: the skills are written for Claude Code/Claude plugins; in other agents, SKILL.md can only be pasted as text, losing the integration of the six tools
- Heuristic scoring: a low hook score is a prompt to revise, while a high score does not guarantee views; avoiding fabricating content without data remains a discipline left to Claude

## Repo health
- **Data as of 2026-12-22:** Stars: **10,946** · Forks: **2,885** · Open issues/PRs: **176** · Last commit: **2026-09-16** · Latest release: **none** · Last push: 2026-09-16 · Archived: no
- Assessment (2026-12-22): **stagnant** — No updates at all since the last commit on 2026-09-16 (97 days), no release; despite 10.9K stars the repo is motionless.

## Best practices
- **Initial setup:** In Claude Code, run `/plugin marketplace add Jakeschincariol/youtube-agent-skill` + `/plugin install youtube-agent`; if copying globally to `~/.claude/skills/yt-*`, fill out `templates/voice.md` and save it as `~/.claude/youtube/voice.md`. This ten-minute step defines the quality of every output.
- **Scripting workflow:** Test a single candidate with `hookscore.py --hook "..."`, then generate five candidates with `/yt-script` and focus only on the top two scores; treat the score as a nudge to rewrite, not a view-count forecast.
- **Retention diagnosis:** Download the CSV from Studio → `python3 retention.py retention.csv --duration 600 --transcript transcript.srt`; check "HOOK LEAK" first, then "CLIFFS", then "SLIDE". If the first 15 seconds are healthy, look for the issue in the title/thumbnail (`/yt-package`) rather than the edit.
- **Fork before adopting:** Since the repo hasn't been updated since launch, apply fixes in your own fork; upstream isn't merging PRs, so run the files from your own copy.
- **Trust/limits:** Manually verify generated scripts and numbers before publishing; after setup, verify the tools work with two real invocations such as `python3 skills/yt-script/hookscore.py --hook "..."` and `python3 skills/yt-edit/deadair.py`.

## Alternatives
- **Practically, your own fork** — clone the 6 tools and SKILL.md files above under `~/.claude/skills/` if you don't want to rely on upstream maintenance
- **Direct Claude/ChatGPT prompts for short-form/hook writing** — if you don't want dependencies or file management, moving the same 21 formulas into your `CLAUDE.md` is enough
- **YouTube Studio's built-in analytics + `/yt-retention`'s CSV** — if Studio suffices outside the retention curve, the tool only reads exports anyway; no extra metrics needed
- **n8n / Make + YouTube Data API** — if you actually want automated publishing and scheduling; this repo intentionally refuses to publish
- **Other Claude skill packs (e.g., superpowers, agent-skills)** — if you want coding/software workflows in addition to YouTube content

## Verdict summary
- ✅ **Use:** You are a creator growing a YouTube channel and want to speed up scripting, packaging, retention analysis, and edit prep with Claude Code; you want an MIT-licensed, free, zero-dependency toolkit; and you are willing to maintain your own fork for extra features.
- ❌ **Skip:** You expect a regularly maintained, versioned project with active bug fixes; you want automated YouTube uploading/scheduling; you want full integration of the six Python tools in a non-Claude agent; or you mistake 10.8K stars for community endorsement and plan to put it in production without risk checks.
