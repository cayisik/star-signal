# ai-job-search — An AI job application framework running on Claude Code that manages the entire job search workflow

**Repo:** https://github.com/ai-job-search-dev/ai-job-search · **Language:** Python (portal CLIs in TypeScript/Bun, CVs in LaTeX) · **License:** MIT

> ↻ 2026-12-03: repo renamed — `MadsLorentzen/ai-job-search` → `ai-job-search-dev/ai-job-search`. Analysis dated 2026-11-02; 74,396 stars that day, last push 2026-11-30.

## What does it do?
A template repo that turns Claude Code into a full-featured job application assistant. You fill out your profile once; the system scrapes and scores job postings for fit (`/scrape`, `/rank`), generates a tailored CV and cover letter in LaTeX for your chosen listing (`/apply`), runs interview prep (`/interview`), and tracks application outcomes (`/outcome`). The author used it in his own job search: 69 applications, 20 first-round interviews, 1 signed contract.

**Setup.** See [pyproject.toml](https://github.com/ai-job-search-dev/ai-job-search/blob/6af107c30b3b57598b7fd68990655924734b337f/pyproject.toml) for the declared environment. Version constraint — `Python >=3.10`.

**Repository layout.** Of 193 files in the [inspected Git tree](https://github.com/ai-job-search-dev/ai-job-search/tree/6af107c30b3b57598b7fd68990655924734b337f), 13 sit at the root. Leading directories by file count include `tests/` (77), `.claude/` (31) and `cover_letters/` (21). The most frequent extensions under `tests/` account for 77 `.py` files. 77 source files match test naming patterns, including [tests/_bash.py](https://github.com/ai-job-search-dev/ai-job-search/blob/6af107c30b3b57598b7fd68990655924734b337f/tests/_bash.py) and [tests/__init__.py](https://github.com/ai-job-search-dev/ai-job-search/blob/6af107c30b3b57598b7fd68990655924734b337f/tests/__init__.py). This counts files, not test cases or coverage. There are 4 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/ai-job-search-dev/ai-job-search/blob/6af107c30b3b57598b7fd68990655924734b337f/.github/workflows/ci.yml) and [.github/workflows/release.yml](https://github.com/ai-job-search-dev/ai-job-search/blob/6af107c30b3b57598b7fd68990655924734b337f/.github/workflows/release.yml) for triggers and runner environments.

## Use cases
- Individual job seekers: job scraping, fit scoring, tailored CV + cover letter generation
- Career switchers: skill-gap analysis and learning plan via `/upskill`
- Interview prep: role-specific question prediction, STAR examples, mock interviews
- Application tracking: CSV tracker + HTML dashboard, Gmail and Notion integrations
- Developers wanting to build custom job board integrations: adding new portals via `/add-portal`
- Agent architecture enthusiasts: a realistic example of Claude Code's skill/command structure

## Pros
- Runs locally: your data never leaves your machine, no 3rd-party application SaaS
- Drafter-reviewer flow: a second agent critiques the draft; enforces a "never fabricate info" rule
- PDF and ATS verification: compiled PDFs are actually measured (page count, overflow, ATS text layer, keyword coverage)
- Very active: commits at review time; CI, safety guards, regular releases, and a contribution guide are in place
- Extensible: you can add portal skills, templates, and evaluation criteria; everything is plain markdown, readable and editable
- Free and open: MIT license; roughly half the workflow isn't code, just plain English instructions

## Cons
- Claude Code required (reference runtime) with no free tier: Pro/Max subscription or API credits needed
- Heavy setup: requires Python 3.10+, Bun, and a full LaTeX distribution (lualatex + xelatex)
- Built-in job board skills target the Danish market; other countries require `/add-portal` or a community fork
- Forks are always public; a separate private repo + upstream setup is mandatory for personal data (SETUP.md §8)
- Quality depends on the active model: no model pinning in the repo; PDF compilation + visual inspection increase token costs
- No auto-apply (by design): submission is always done manually

## Repo health
- **Data as of 2026-12-22:** Stars: **76,784** · Forks: **24,164** · Open issues/PRs: **14** · Last commit: **2026-12-21** · Latest release: **v2.4.0** (2026-12-21) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — last commit and release v2.4.0 published on 2026-12-21; regular maintenance continues with 14 open issues/PRs.

## Best practices
- **Beginners → Initial setup:** Do not fork; follow the recipe in SETUP.md §8 to create a private repo + upstream remote (forks cannot be made private later) → run `tools/install_portal_clis.py` → fill out your profile with `/setup`.
- **Quality-focused profile:** During `/setup`, describe the actual work rather than just titles: projects, tools, measurable achievements → this is the single biggest factor determining output quality.
- **Adapting to your market:** Outside Denmark, add your local board for `/scrape` using `/add-portal`; for a quick start, use the country-agnostic `linkedin-search` (-l flag) and `freehire-search` CLIs.
- **Staying up to date:** Don't pull raw `master`; update to tagged releases → preview which personal files changed with `check_upstream_updates.py` and which commits can be skipped with `upstream_triage.py`.
- **Security:** Read all code before copying a portal skill from another fork (the included CLIs are pre-vetted); run tests offline (`bun test`).

**Worked example.** Map each job requirement to résumé evidence. Remove invented figures and distinguish two roles at one company by posting ID. Review the final submission personally.

Related source — [SETUP.md](https://github.com/ai-job-search-dev/ai-job-search/blob/6af107c30b3b57598b7fd68990655924734b337f/SETUP.md).

## Alternatives
- **Standard AI chat + manual editing** — this setup is overkill if you're only submitting a few applications
- **SaaS tools like Teal / Rezi** — zero setup, browser-based; but they hold your data and may require a paid plan
- **CV-only agents like ResumeLM** — generate only CVs/cover letters; no scraping, tracking, or interview prep
- **Writing your own Claude Code skill** — a simpler, solo version of the same idea; maintenance is entirely on you
- **Using inside Codex/Antigravity** — portal skills work out of the box; the full workflow isn't supported upstream and requires a fork

## Verdict summary
- ✅ **Use:** If you are in a serious, structured job search, have a Claude Code subscription, and want every application tailored to the job posting; also great for anyone looking to learn agent-based workflow architecture.
- ❌ **Skip:** If you're only applying occasionally, don't want to deal with LaTeX/terminal setup, or don't want to pay for a Claude Code subscription.
