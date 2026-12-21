# goutoujunshi — Chinese Codex "relationship advisor" skill that validates emotions first, analyzes the relationship, and outputs an action plan

**Repo:** https://github.com/shengjidaguai-china/goutoujunshi · **Language:** Python · **License:** MIT

## What does it do?
Known in China as "狗头军师" (Goutoujunshi), this is a relationship advisor installed as a local Skill for Codex and similar coding agents. It first meets the user emotionally on the situation they describe or provide via screenshots/chat logs; then separates facts, assumptions, and unknowns, loads only the relevant 1–3 files from a 135-source knowledge base covering relationship psychology, law, and communication, and produces a single priority recommendation, a send-ready message, an observation window, and a "stop condition." Designed for Chinese-speaking users who want a reasoned next step in dating, conflict, breakup, or marriage decisions beyond asking AI "what should I text?"

## Use cases
- How to reply to a message: first a copy-ready response, followed by timing and likely reactions
- Planning flirting, reconnecting, asking someone out, advancing, or clarifying a relationship
- Analyzing long chat logs/screenshots: locking speaker identities and separating facts from assumptions (optional ChatLab integration)
- Choosing between two people; comparing reciprocity, realism, risk, and opportunity cost
- Breakups, infidelity, reconciliation, marriage, and family decisions; Chinese law and safety guidance
- Consent-based local "short memory": recalling profiles and updates from prior sessions, with pause/delete controls

## Pros
- Clear, repeatable workflow: emotion → profile → fact/assumption/unknown split → knowledge loading → recommendation → action + observation window + stop condition
- Comprehensive knowledge base tagged by evidence level: relationship psychology, attachment, MBTI limits, communication, PUA risks, sexuality, marriage, Chinese family law, philosophy
- Written ethical boundaries: low-risk alternatives instead of manipulation/ghosting/pressure; safety protocol for explicit rejection, abuse, stalking, and suicide risk
- Privacy-conscious design: local skill with no server or telemetry; memory stored in constrained SQLite only with explicit consent, with view/pause/revoke/delete controls
- Maintenance tooling: `validate_skill.py` validator and GitHub Actions CI, plus multilingual READMEs (EN/JA) and contributing guide
- MIT license; commercial use and modification permitted

## Cons
- No official releases or packages: GitHub Releases is empty (404), and installation in the README relies on "asking your AI assistant in natural language to install it" or manually running `git clone` into `~/.codex/skills/`
- Content and output are largely in Chinese and tailored to Chinese legal/social contexts, with no adaptation for Turkish or other cultures
- Sustainability risk: no commits since September 2026, small/single-maintainer community project; README/badge links still point to the old `powerycy/goutoujunshi` namespace
- Not an actual "counselor"—just instructions plus a Markdown knowledge base fed to an LLM: recommendation quality depends on the underlying model (Codex/Claude, etc.), with no independent efficacy evaluation
- The 135-reference claim is self-reported; accuracy and recency of sources have not been independently audited
- Sensitive data risk: providing real relationship/chat data is the user's responsibility; enabling memory creates a local personal profile file on the machine

## Repo health
- **Live (2026-12-21):** Stars: **10,953** · Forks: **1,097** · Open issues: **13** · Last commit: **2026-09-15** ("docs: make skill installation prompt platform-neutral (#35)") · Last push: 2026-09-20 · Latest release: **none** (Releases 404) · Not archived
- Assessment: **stagnant** — launched in July 2026 and quickly reached ~11K stars, but has had no commits for the past 3 months and publishes no releases; usable as content, but active development support should not be expected.

## Best practices
- **Quick install (Codex):** Clone into the skills directory (`~/.codex/skills/goutoujunshi`) → validate structure with `python3 scripts/validate_skill.py` → invoke with `$goutoujunshi`. For other agents (Claude Code/OpenCode), use the `skills` CLI or copy `SKILL.md` to the appropriate directory.
- **Intake form:** Describe behaviors and events rather than MBTI or 0–100 scores whenever possible (e.g., "didn't reply for 3 days, then sent a short text"); leave unknown fields blank so the model asks only what would change the recommendation.
- **Chat analysis:** Provide text exports instead of screenshots for long logs; explicitly confirm speaker mapping in the first step or identities may get mixed up.
- **Memory:** When prompted for consent on first use, use a nickname instead of real names, phone numbers, or company names; use the corresponding command to revoke consent or delete records later.
- **Safety:** If abuse, stalking, threats, suicidal ideation, or legal disputes are involved, follow professional/crisis-line referrals instead of the skill's general dating advice; outputs are not medical or legal advice.

## Alternatives
- **General Claude/Codex chat** — if you do not want extra structure for simple "what should I reply" questions
- **Agentmemory / CLAUDE.md-based memory skills** — if you already have a memory layer; use goutoujunshi purely as a Markdown relationship knowledge base
- **One-on-one therapist / couples therapy** — if mental health, trauma, or a breakup crisis is serious; this tool does not replace professional care
- **ChatLab or similar chat analysis tools** — if you only need message statistics/speaker analysis (already optionally integrated as infrastructure)
- **A local relationship assistant in your language / your own SYSTEM PROMPT** — if language and cultural alignment matter more than a Chinese knowledge base

## Verdict summary
- ✅ **Use:** You speak Chinese and want to add a structured, reasoned, and ethically bounded advisory workflow for daily relationship questions to an agent like Codex/Claude/OpenCode; especially if China-context relationship/legal knowledge and consent-based local memory are useful, and MIT licensing and offline operation matter.
- ❌ **Skip:** You need stable releases and active maintenance as part of a production/automated product (no commits for 3 months, no releases); you expect direct advice quality for non-Chinese/Turkish cultures; you are not permitted to persist real chat data on the machine; or you plan to use it instead of professional support for serious situations like mental health crises, legal disputes, or safety threats.
