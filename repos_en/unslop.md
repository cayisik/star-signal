# unslop — an agent skill for Claude Code, Codex, and Antigravity that turns AI-smelling (vibecoded) UIs into product-specific designed screens

**Repo:** https://github.com/heydamir/unslop · **Language:** JavaScript · **License:** CC-BY-4.0

## What does it do?
unslop is not an application library; it is a skill made up of instructions and helper scripts loaded into a coding agent. It first audits the screen's "slop" signals (purple gradients, glow effects, emoji icons, loud copy, uneven spacing) with their exact locations, derives a design direction from the product (character, world, 1–2 moments to carry color, signature detail) for approval, and then refines the screen across nine sequential passes (spacing → color → icons → copy → typography → layout → detail → visuals → motion). Features, content, and section order are preserved; what changes are dimensions, colors, wording, and imagery. It works on React/Next, Vue, Svelte, Tailwind, plain HTML/CSS, and even on a live URL alone.

## Use cases
- Turning a dashboard, app screen, or landing page built with Claude Code/Codex that feels "made by AI" into a purposefully designed UI
- Grabbing a copy of a live site you don't own the code for via `snapshot.mjs`, redesigning it, and handing the result back to the site owner
- Enforcing a single UI quality baseline (audit checklist + token values) in a project where multiple teammates are vibecoding
- Recording and sharing a sub-10-second story video showing the screen fixing itself after approval
- Auditing an existing screen to check if it's already solid; fixing only detected issues in mild-slop cases (polish mode) without breaking the brand, and leaving clean screens untouched

## Pros
- Audit first, edit second: 78 signals in `references/signs.md` are listed across 11 groups with locations; no code changes before direction approval, reducing rework
- Nine passes run in a fixed order with exact values defined in `tokens.md` (e.g., 4px grid); putting spacing first establishes rhythm from the ground up
- Preserves content: in an independent comparison, a plain "make it prettier" prompt deleted the pricing plans list and added new cards, whereas unslop kept the existing section and reported measurable cleanup such as emoji counts dropping 30→0
- Stack-agnostic and multi-agent: Claude Code plugin (`claude plugin install unslop --marketplace heydamir/unslop`), skill folder copy for Codex and Antigravity; repo includes sample screens and tests for snapshot/story scripts
- The "quiet chrome, one bright element" principle sets the product apart from generic templates
- Very low open issue count and rapid star growth; license permits commercial use with attribution

## Cons
- Prompt, not code: there is no programmatic enforcement, so results depend on the model. Independent tests caught 4px rule violations, fabricated numbers, and inaccurate self-checklists; outputs must be verified with scripts and visual inspection
- Very new: launched October 29, 2026 with no releases; rules and file layout can shift rapidly, and there is single-author risk
- The direction-approval step can be skipped in non-interactive/headless runs (the agent may assume "approved" and continue); if you don't want confirmation, state it explicitly
- If a hero image is needed, it requires a paid service like fal/Replicate/OpenAI images/Higgsfield (each generation shows the prompt and asks approval); if no image service is configured, this step is skipped
- Live-site mode (Playwright snapshot) does not carry over script-drawn animated backgrounds; story video additionally requires Playwright + ffmpeg
- On projects with a mature design system, forgetting to specify "preserve the brand" may cause a full screen redesign; on pages selling a promotional vibe, a minimalist pass can hurt conversion
- CC BY 4.0 attribution requirement: copies/adaptations require credit to Damir Sokolovsky + a link to the repo

## Repo health
- **Data as of 2026-12-22:** Stars: **32,720** · Forks: **2,205** · Open issues/PRs: **5** · Last commit: **2026-12-18** · Latest release: **none** · Last push: 2026-12-18 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and last push 2026-12-18; opened on 2026-10-29, the repo reached 32,720 stars, but no release has been published.

## Best practices
- **Claude Code installation:** Run `claude plugin install unslop --marketplace heydamir/unslop`, then say `/unslop this dashboard` in a new session. Delete any old `~/.claude/skills/` copy if present; otherwise `/unslop` will invoke that instead
- **Pinning to one project in a team:** Install from the project root with `--scope local` (just you) or `--scope project` (the team); teammates will still need to add the marketplace and run the same command
- **Drive the direction yourself:** Look at the screen and brief the agent on "what the user must understand on this screen and which concrete visual/data conveys it"; never skip reading the five-line direction proposal—if the direction is wrong, all nine passes are wasted
- **Live link when you don't have the code:** Capture a copy with `node scripts/snapshot.mjs <url> unslop/original.html`, start by comparing against `original.live.png`, and note in the report that the result is a copy meant for the site owner
- **Verify the output:** Don't trust the model's own checklist; verify spacing values via script, inspect numbers and copy by eye, and check the rendered page in a browser

## Alternatives
- **Plain prompt** ("make this UI look better without smelling like AI") — removes most gradients/emojis on the same screen; however, it lacks guards against deleting sections/inventing new content and has no direction-approval step
- **Hallmark (Nutlope/hallmark)** — focused on a theme library and anti-pattern scanning; an alternative route to unslop when you want a "from-scratch brand feel"
- **Your own design system / frontend-design skills** — if you already have a design system, use only unslop's audit + polish mode rather than its full redesign
- **Professional designer** — the author himself offers a $199 single-screen unslop service; for critical screens, a human eye remains the most reliable option

## Verdict summary
- ✅ **Use if:** An agent-generated screen screams "AI made this" and plain prompts aren't enough; you want an audit and direction sign-off first, followed by a nine-pass cleanup that preserves content; you use Claude Code, Codex, or Antigravity.
- ❌ **Skip if:** You'll ship the output without anyone reviewing it (risk of fabricated numbers); you have an established brand and design system and plan to run it without saying "preserve the brand"; promotional hype is part of your conversion strategy; you require strict release discipline and a long track record.
