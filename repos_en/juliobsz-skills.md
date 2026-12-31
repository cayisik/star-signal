# skills (/awwwards) — an agent skill that builds award-caliber websites from a one-line brief

**Repo:** https://github.com/juliobsz/skills · **Language:** TypeScript (mostly Markdown instructions + Node scripts) · **License:** MIT

## What does it do?

An "agent skill" named `/awwwards`—an instruction package loaded into agents like Claude Code, Codex, Cursor, and OpenCode. You give the agent a one-line brief such as "build a portfolio site, my name is Julio"; the agent takes on the roles of creative director, designer, and frontend developer to define a concept, build a design system, implement the site with Next.js/Astro, and test it in a real browser, iterating until it scores 8/10. Although the repo is named "skills," it contains a single skill: `awwwards/`.

**Repository layout.** Of 119 files in the [inspected Git tree](https://github.com/juliobsz/skills/tree/f8ffba28b94a5ca20c5c75821af1c5fce5557a27), 4 sit at the root. Leading directories by file count include `tests/` (79), `awwwards/` (23) and `jury/` (7). The most frequent extensions under `tests/` account for 27 `.ts`, 8 `.md` and 8 `.tsx` files. 40 source files match test naming patterns, including [tests/smoke.mjs](https://github.com/juliobsz/skills/blob/f8ffba28b94a5ca20c5c75821af1c5fce5557a27/tests/smoke.mjs) and [tests/_gen/build.py](https://github.com/juliobsz/skills/blob/f8ffba28b94a5ca20c5c75821af1c5fce5557a27/tests/_gen/build.py). This counts files, not test cases or coverage. There is one GitHub Actions definition. See [.github/workflows/ci.yml](https://github.com/juliobsz/skills/blob/f8ffba28b94a5ca20c5c75821af1c5fce5557a27/.github/workflows/ci.yml) for triggers and runner environments.

## Use cases

- Personal portfolio sites (derives a concept from your own name, work, and real projects)
- Product launch pages (with briefs like "launch page for X, it should feel insane")
- Design studio / agency showcase sites
- Redesigning an existing landing page (targeting "make it Site of the Day worthy")
- Auditing the quality of any site using standalone scripts (`audit.mjs`, `shoot.mjs`)
- Producing a fast, high-craft first version for freelance or agency projects

## Pros

- **Multi-agent support:** installs into Claude Code, Codex, Cursor, Gemini CLI, OpenCode, and Copilot via `npx skills add juliobsz/skills -g`
- **Verified output:** production build + Playwright screenshots + axe-core accessibility + LCP/CLS measurement + rubric scoring loop ("proven, not assumed")
- **Anti-generic principles:** purple gradients, glassmorphism, fake awards/metrics, and "elevate your brand" clichés are explicitly banned
- **Standalone scripts:** `audit.mjs`, `shoot.mjs`, etc. run independently on any site without the skill
- **Free and open:** MIT license; GSAP is now free with all plugins, and the stack is fully open source (GSAP + Lenis + OGL)
- **Transparent limitations:** the README candidly documents its own weaknesses (runtime, token cost, model dependency)

## Cons

- **Brand new:** repo launched on October 12, 2026—3 days old. No long-term maintenance track record, no releases yet, and virtually zero community feedback
- **Slow and expensive:** a full run means concept + design system + build + multiple rounds of screenshot fixes—expect a long session and high token consumption
- **Model-dependent:** requires a strong vision-capable model; concept and visual QA quality degrade with weaker models
- **Dependencies:** Node 22.20+, Playwright + axe-core (the skill installs these itself, but it adds overhead)
- **You bring the content:** if you don't provide real photos, projects, or copy, the site is delivered with placeholders
- **Executes code on your machine:** because the skill runs builds and scripts, reading `awwwards/SKILL.md` before installing is recommended (the README itself notes this)

## Repo health
- **Data as of 2026-12-22:** Stars: **2,060** · Forks: **107** · Open issues/PRs: **1** · Last commit: **2026-12-09** · Latest release: **none** · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last push 2026-12-22, last commit 2026-12-09; live development continues with 2,060 stars, 107 forks and only 1 open issue.

## Best practices

- **Personal portfolio:** `npx skills add juliobsz/skills -g` → in a new session run `/awwwards` → put your real name, occupation, city, and 2–3 real projects in the brief. The concept grows out of your story rather than placeholders
- **Product launch:** Provide a one-sentence emotional target ("this should feel insane") and let the agent choose from three candidate concepts; the more you micromanage the process, the more generic it becomes
- **Redesigning an existing project:** Run the skill in the existing project root—the agent uses your stack rather than forcing a new framework
- **Skill-less QA:** Run `node ~/.claude/skills/awwwards/scripts/audit.mjs https://siteniz.com/` on any site to get an SEO/a11y/weight report; installing it alongside the `/anatomy` skill adds an isometric figure to the "how it works" section
- **Deploy control:** The skill deploys nothing without your approval; a Vercel/Netlify/Cloudflare account is only needed if you choose to deploy

**Worked example.** Test real product names and long pricing copy in two designs. Distinguish subjective jury preferences from keyboard, readability and task completion findings.

Related source — [jury/SKILL.md](https://github.com/juliobsz/skills/blob/f8ffba28b94a5ca20c5c75821af1c5fce5557a27/jury/SKILL.md).

## Alternatives

- **[ai-design-skills](https://star-signal.winternai.workers.dev/en/repos/ai-design-skills/)** — Pre-built skill collection teaching AI coding agents Tailwind-based, single-brand landing page and Figma design rules.
- **[scroll-craft](https://star-signal.winternai.workers.dev/en/repos/scroll-craft/)** — A skill that teaches AI agents to design distinctive, scroll-driven web pages.
- **[scroll-world](https://star-signal.winternai.workers.dev/en/repos/scroll-world/)** — an agent skill that turns a brand into a seamless, scroll-driven AI-generated 3D world landing page.

## Verdict summary

- ✅ **Use:** If you want an "award-quality" portfolio, launch, or showcase site; use a strong agent like Claude Code/Codex paired with a vision-capable model; are okay with a long, token-heavy session; and want automated QA with screenshots and accessibility audits
- ❌ **Skip:** If you want a quick snippet or minor edit; work with a weak or non-multimodal model; need an established tool with years of maintenance history; or don't have time to supply the site's content (photos, copy)
