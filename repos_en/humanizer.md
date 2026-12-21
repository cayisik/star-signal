# humanizer — agent writing skill that cleans up formulaic AI phrasing

**Repo:** https://github.com/blader/humanizer · **Type:** Agent Skill (core instructions in Markdown; GitHub classifies language as Python) · **License:** MIT

## What does it do?
Humanizer instructs a coding or writing agent to spot common AI writing patterns in text and rewrite them more naturally and directly. It checks 26 patterns inspired by Wikipedia's "Signs of AI writing" guide, directing the agent to preserve claims, avoid adding unsourced information, and ask for missing details when needed. It is not a standalone humanizer model or an AI-detector bypass tool: your configured agent/model performs the rewrite.

## Use cases
- Simplifying AI-drafted blog posts, announcements, and social media copy
- Reducing repetition in READMEs, documentation, and technical explanations
- Aligning text with a user's style based on a writing sample
- Editing only prose in a file while preserving code and links
- Making agent responses shorter and more reader-friendly

## Pros
- Works with Codex, Claude Code, and other tools supporting Agent Skills
- Defines a clear workflow: flag patterns, draft rewrite, compare claims, output final text
- Includes a rule against adding unsourced details like names, numbers, dates, or quotes
- Aims to preserve code, frontmatter, and link targets in file mode
- MIT-licensed; requires no separate service or paid API

## Cons
- **Not for bypassing AI detectors:** The project explicitly rejects this goal; the README notes detectors may still flag output as AI-written
- Output quality depends on the agent's underlying model; instructions don't guarantee factual accuracy or voice preservation
- The 26 patterns can reflect stylistic preferences; intentional dashes, repetition, or emphasis may be stripped unnecessarily
- Examples and language rules are English-centric; edits to Turkish text require careful review
- The "16/16 blind test" claim in the README is self-reported by the project; a small-sample result does not guarantee general effectiveness
- Applying it to human-written text can flatten the author's voice; it's safer to provide a style sample first and compare results

## Repo health
- **Live (2026-12-03):** Stars: **76,450** · Forks: **6,020** · Open issues/PRs: **15** · Last push: 2026-11-19 · Latest release: **v4.0.0** (2026-11-10)
- Last commit: **October 16, 2026** · Stars: **61,438** · Open issues: **12** · Latest release: **v3.1.0 (September 28, 2026)**
- Assessment: **Active and widely used.** Commits have landed since the last release, and the pattern list is updated via community feedback. Star count is not a measure of quality or effectiveness.

## Best practices
- **Turkish X post:** Provide a short sample of your own writing first; after editing, check that idioms, tone, and sentence rhythm are preserved.
- **Blog/announcement:** Specify the target audience and brand voice to keep; review problematic sections rather than rewriting everything blindly.
- **Technical text:** Run in file mode; verify commands, code, versions, numbers, and links against the source.
- **High-stakes content:** Diff the final text against the original; verify every added or removed claim.
- **Human writing:** Have it list patterns only first or test on a copy; never overwrite the original file directly.

## Alternatives
- **No AI Slop** — if you want a "detect without touching" workflow that reports patterns before rewriting.
- **Built-in agent editing** — if you only need to polish a few sentences without installing a separate skill.

## Verdict summary
- ✅ **Use:** If you want to make an AI draft clearer and less formulaic for human readers; review the output manually for Turkish text.
- ❌ **Skip:** If you want to bypass AI detectors, automatically "fix" human writing, or guarantee claim preservation without source verification.
