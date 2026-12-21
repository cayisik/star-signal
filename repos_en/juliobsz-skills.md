# skills (/awwwards) — an agent skill that builds award-caliber websites from a one-line brief

**Repo:** https://github.com/juliobsz/skills · **Language:** TypeScript (mostly Markdown instructions + Node scripts) · **License:** MIT

## What does it do?

An "agent skill" named `/awwwards`—an instruction package loaded into agents like Claude Code, Codex, Cursor, and OpenCode. You give the agent a one-line brief such as "build a portfolio site, my name is Julio"; the agent takes on the roles of creative director, designer, and frontend developer to define a concept, build a design system, implement the site with Next.js/Astro, and test it in a real browser, iterating until it scores 8/10. Although the repo is named "skills," it contains a single skill: `awwwards/`.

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
- **Live (2026-12-03):** Stars: **1,706** · Forks: **83** · Open issues/PRs: **0** · Last push: 2026-11-30 · Latest release: none

- Last commit: Oct 13, 2026 (3 days ago) · Stars: 351 · Forks: 10 · Open issues: 0 · Latest release: none
- 20 commits and 351 stars in 3 days = a viral launch. Single-maintainer (`juliobsz`) project.
- **Assessment:** Very active but very young — too early to call it "maintained"; currently in "fast-moving new project" territory

## Best practices

- **Personal portfolio:** `npx skills add juliobsz/skills -g` → in a new session run `/awwwards` → put your real name, occupation, city, and 2–3 real projects in the brief. The concept grows out of your story rather than placeholders
- **Product launch:** Provide a one-sentence emotional target ("this should feel insane") and let the agent choose from three candidate concepts; the more you micromanage the process, the more generic it becomes
- **Redesigning an existing project:** Run the skill in the existing project root—the agent uses your stack rather than forcing a new framework
- **Skill-less QA:** Run `node ~/.claude/skills/awwwards/scripts/audit.mjs https://siteniz.com/` on any site to get an SEO/a11y/weight report; installing it alongside the `/anatomy` skill adds an isometric figure to the "how it works" section
- **Deploy control:** The skill deploys nothing without your approval; a Vercel/Netlify/Cloudflare account is only needed if you choose to deploy

## Alternatives

- **frontend-design skill (Anthropic/community)** — if lightweight design guidance is enough and you don't want the QA loop and script overhead
- **v0.dev / Lovable / Bolt** — for people who want instant results in the browser, though you're tied to a platform and outputs tend to feel more templated
- **ui-ux-pro-max / julianromli/ai-skills** — for those wanting a broad "design + frontend" collection rather than a single skill
- **Raw prompt without a skill** — full control and zero setup, but high risk of generic results without a structured concept/QA process

## Verdict summary

- ✅ **Use:** If you want an "award-quality" portfolio, launch, or showcase site; use a strong agent like Claude Code/Codex paired with a vision-capable model; are okay with a long, token-heavy session; and want automated QA with screenshots and accessibility audits
- ❌ **Skip:** If you want a quick snippet or minor edit; work with a weak or non-multimodal model; need an established tool with years of maintenance history; or don't have time to supply the site's content (photos, copy)
