# no-ai-slop — Agent skill that strips 20+ AI writing clichés without flattening the author's voice

**Repo:** https://github.com/petergyang/no-ai-slop · **Language:** Python · **License:** MIT

## What does it do?
An agent skill created by Peter Yang that teaches coding/chat agents like Claude Code, Codex, and ChatGPT to act like a "sharp human editor". Rules in `skills/no-ai-slop/SKILL.md` strip out 20+ clichés—such as "It's not X. It's Y.", "What nobody tells you…", "Here's the thing", ornate colon openings, words like "delve/leverage/robust", and AI-style closing lines—aiming not for generic polish, but to preserve the writer's word choice, rhythm, and humor. It has two modes: **Edit** (rewrites the text and outputs a "What changed" report) and **Detect** (highlights every matched pattern with line quotes without altering anything; it does not guess whether AI wrote it). `eval.md` serves as a checklist the agent runs on its own output after editing. There is almost no code: the repo is a Markdown prompt pack plus a small Python script (`scripts/build_plugin.py`) that packages the plugin.

## Use cases
- Cleaning up your own newsletter, blog, or LinkedIn/X drafts so they don't "smell like AI" (primary target audience: content creators)
- Filtering agent-generated READMEs, documentation, or announcement copy before publishing
- Reporting which AI patterns appear in a text without altering it (detect mode)
- Creating a shared team "writing hygiene" checklist (adding `eval.md` to pre-push checks)
- For laughs: generating the cringiest possible AI post with "Draft an AI slop post about …" (satire)

## Pros
- Single-file, zero-dependency: `npx skills add petergyang/no-ai-slop --skill no-ai-slop --global --yes` or simply telling the agent "Install the /no-ai-slop skill globally from https://github.com/petergyang/no-ai-slop" is all it takes
- "Minimum effective edit" principle: leaves strong human sentences intact and preserves genuine hedging like "I think / maybe / to be honest"; unlike aggressive "kill all adverbs" rulesets
- Detect mode makes no authorship claims; it only returns quotable evidence (pattern + line), avoiding false accusations
- With `eval.md`, the agent audits its own output before returning changes, and marks unsourced claims as "citation needed" instead of deleting them
- Positive results in independent benchmarks: ranked 4th (78/100) in Growth Method's 10-skill comparison with an 8.1/10 judge score (2nd highest); ranked 1st (67/75) in WebReactiva's 3-text test; won 14 out of 20 blind comparisons in SkillDemo
- MIT-licensed, completely free, and editable; adapting it beyond English only requires translating a single file

## Cons
- Static rule list: AI tropes evolve with new model releases; the repo hasn't been updated since September 2, 2026, with 32 open issues/PRs piling up (14 issues + 18 PRs)
- Effectiveness depends on the underlying model: in some tests, applying the rules deleted an entire "Conclusion" section, while in others it left 39 out of 66 AI traces behind
- Because `eval.md` sits as a passive "check this file" reference, agents ran that checklist in only 12.5% of runs in one test—critical rules aren't guaranteed to execute every time
- Strips surface-level clichés, not empty substance: a text with no clichés and no ideas just becomes "professional-looking empty prose"
- English-centric ruleset (word lists, sentence patterns); doesn't deliver the expected accuracy on Turkish, other languages, or code comments
- A style guide based on one person's ear extracted from the author's personal system; although free and MIT-licensed, the README funnels to a paid newsletter/course. Detect mode is not proof of AI authorship and cannot be used for moderation/security decisions

## Repo health
- **Live (2026-12-21):** Stars: **14,355** · Forks: **1,018** · Open issues/PRs: **32** (14 issues + 18 PRs) · Last commit: 2026-09-02 · Latest release: **v1.0.6** (2026-08-01) · Created: 2026-07-07 · Not archived
- Assessment: **stagnant** — a small Markdown skill that gained 14K stars in 5.5 months; no commits since September 2026 and issues/PRs are accumulating. Without code, frequent releases aren't strictly required, though community fixes are piling up.

## Best practices
- **Editing your own writing:** Write the draft manually first, then pass `/no-ai-slop (your draft)` to the agent; use "detect" mode when you only want to see findings and make the call yourself. Make edit mode routine before publishing agent-written prose (the pattern from the source blog's AGENTS.md).
- **Installation:** For global use, run `npx skills add petergyang/no-ai-slop --skill no-ai-slop --global --yes`; on ChatGPT/Codex, you can use the `.codex-plugin/plugin.json` package in the repo.
- **Auto-enforcing in an agent:** Add a rule to `AGENTS.md`/`CLAUDE.md` to "run newly added/edited prose through `no-ai-slop` detect mode and report findings with quotes"; do not apply it to chat replies, commit messages, or code comments.
- **Making the eval check mandatory:** `eval.md` gets skipped when left as a passive link; copy critical items (no fabricating sources, don't delete existing "Conclusion" sections) directly into `SKILL.md` or your project instructions.
- **Using with Turkish:** Update and test the pattern list in your own fork with Turkish equivalents (e.g., "bilmeniz gereken şu ki", "işin sırrı şurada"); don't run the English ruleset directly on Turkish prose.

## Alternatives
- **humanizer (blader)** — ranked 1st (81/100) in Growth Method's ranking if you want stronger AI-trace removal; however, it alters claims more heavily (24)
- **zero-slop / ce-noslop** — if preserving factual accuracy is critical (zero-slop scored 79/100 with 4 edits)
- **avoid-ai-writing / the-antislop** — for deterministic code-based linting or CI; higher catch rate than no-ai-slop on RegisterBench
- **unslop** — if you want to strip only blatant traces from legal/technical text while barely touching human prose
- **stop-slop** — if you want an aggressive pass with strict, absolute rules ("kill adverbs", "no em dashes"); high risk of mangling human writing
- **Plain human editing / your own short prompt** — if you just want clarity rather than AI-trace hunting; zero dependencies and zero maintenance

## Verdict summary
- ✅ **Use:** If you produce English content and want to reduce AI-isms in your drafts while preserving the author's voice; if you want a lightweight pre-publish filter for agent outputs; if an MIT-licensed, single-file, instant-install solution is enough.
- ❌ **Skip:** If you want to use it directly for Turkish or multilingual writing (the rule set is English); if you want deterministic, measurable auditing in CI; if you expect proof/verdicts on AI authorship; if you want active maintenance and issue resolution (last commit September 2026).
