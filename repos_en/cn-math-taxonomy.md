# cn-math-taxonomy — 13-subject JSON knowledge graph, prerequisite network, and question bank aligned with China's K–12 curriculum

**Repo:** https://github.com/xiaoyang111222/cn-math-taxonomy · **Language:** Python · **License:** CC BY-NC 4.0 (API reports NOASSERTION; LICENSE and package.json state CC BY-NC 4.0)

## What does it do?
Presents learning points, "know-this-first" (prerequisite) links between them, and questions for each point as JSON across 13 subjects for primary and secondary education (grades 1–12) in China (math, Chinese, English, physics, chemistry, biology, history, geography, politics, ethics & law, science, AI literacy, programming). Tagged to official curriculum standards and the chapter order of People's Education Press (PEP) / unified-edition textbooks, with mapping files for different editions such as Shanghai (沪教), Jiangsu, and Beijing. Alongside the dataset sit validation scripts, tests, and docs; the source code for the website/diagnostic app was moved to a private repository on November 25, 2026.

## Use cases
- Learning map and "find the missing prerequisite" diagnostic flow in a practice/quiz app for Chinese K–12 content
- Educational analytics and learning path recommendation: topological sorting and missing-concept detection over `dependencies.json`
- Feeding structured curriculum context tagged by subject, grade, and chapter to an LLM/RAG tutor assistant
- Attaching your own question bank or textbook mapping to the existing 4,422-node graph (`mappings/`, `id-aliases.json`, `scripts/validate.py`)
- Chinese curriculum-alignment research: 1,158 curriculum standard items and `standards` references on each node
- Citable via `Citation.cff` and versioned data package (release zip) for derivative datasets/research

## Pros
- Broad and current coverage: 4,422 learning points, 7,077 prerequisite edges (3,811 `hard`, 3,266 `soft`), 17,856 questions, 13 subjects, 1,158 curriculum items; math alone has 883 points and 3,700 questions
- Python toolchain running on pure JSON + standard library: `python3 scripts/validate.py` checks cycles, duplicate edges, orphan nodes, and curriculum references; `npm test` runs data tests + question validation + doc-count checks
- Transparent sourcing and limitation docs: README and docs list individually which textbook volumes are verified against official sources versus third-party/unverified; `CHANGELOG.md` tracks historical ID changes
- Stable IDs and subject-level splitting: prefixes like `cnm_`, `cne_`, `cnc_`, `cna_`, legacy ID mappings via `id-aliases.json`, questions split by subject (`data/questions/`)
- Versioned data packages: dated tags like `v2026.12.11` and ~5.7 MB zip releases; data remains usable standalone even after the site code split
- Active development: nearly daily data commits, CI (`ci.yml`), issue/PR templates, contribution guide, and strong community interest (11,373 stars, 3,076 forks)

## Cons
- **License restriction:** CC BY-NC 4.0; commercial use (paid apps/courses, paid enterprise services) requires separate permission. In open issue #18, a user asked about eligibility for a free WeChat mini-program—no legal clarity if you plan to monetize
- **No human vetting:** The README explicitly states that prerequisite links, `hard`/`soft` distinctions, question difficulty, and distractors are AI-generated and unvalidated by teacher/student data; questions have not passed teacher approval
- **Dataset-heavy repo:** Since the 2026-11-25 split, website/diagnostic code is not here (private repo); anyone wanting to reproduce the site won't find a ready app, only data + data scripts
- **Description/copy discrepancy:** The GitHub description still says "11 subjects, 4,234 points, 6,671 edges, 17,104 questions," whereas the README and `package.json` state 13 subjects / 4,422 / 7,077 / 17,856. Counts need to be verified from the source files
- **Coverage and accuracy gaps:** some textbook volumes (e.g., Grade 9 Semester 2, some elementary volumes) come from third-party sources ("unofficial, to be verified"); high school math Edition A is a draft and may change after verification; does not cover non-Chinese K–12 curricula
- **Language and target audience:** content, docs, and commit messages are mostly Chinese; Turkish/English use requires field translation and mapping effort. 4–5 questions per topic is a limited bank; diagnostics ask at most 2 questions, not a full assessment instrument
- Backlog of open PRs accumulated (most of the 14 open issues/PRs are PRs); contribution acceptance may be slow. 357 of the repo's 369 commits are from a single author

## Repo health
- **Live (2026-12-21):** Stars: **11,373** · Forks: **3,076** · Open issues/PRs: **14** · Last commit: 2026-12-21 · Latest release: **v2026.12.11** (2026-12-11)
- **Live extras:** Created 2026-10-18 · Last push 2026-12-21 · 369 commits · 57 watchers · GitHub license field NOASSERTION, LICENSE file CC BY-NC 4.0 · CI: `ci.yml` present
- Assessment: **active** — 11,373 stars in 2 months; data updates almost daily, dated releases ship, CI and tests are present; however, content vetting and coverage gaps persist.

## Best practices
- **Scenario: adding a Chinese curriculum map to your own quiz app** → download the dated zip via `gh api repos/xiaoyang111222/cn-math-taxonomy/releases/latest`, grab `data/topics.json` + `data/dependencies.json` + `data/questions/<subject>.json`; `main` may be ahead of the release, so pin a tagged version in production.
- **Scenario: validating data integrity** → run `python3 scripts/validate.py` at the repo root; before commercial/production use, run `npm test` (validate + `check_figures` + `verify_questions` + `check_doc_numbers`). Only the standard library is required.
- **Scenario: diagnosing "why is this student struggling?"** → pick a `topicId`, gather incoming `prerequisiteId` entries in `dependencies.json`, prioritize `hard` edges; example in README: prerequisites for `cnm_221` (配方法). Start from root nodes marked `root_reason`.
- **Scenario: mapping a different textbook edition** → inspect variant files under `data/mappings/` (e.g., `hukeji-math-junior.json`, `beijing-math.json`), add your edition per `docs/edition-mappings.md`; don't invent new IDs, keep backward compatibility via `id-aliases.json`.
- **Scenario: commercial product plans** → because of CC BY-NC 4.0, obtain written permission first via an issue or the email/X in the README; alternatively check openly licensed derivatives (verify their licenses yourself).

## Alternatives
- **sijie-yin/pure-math-taxonomy** — "clean" version derived from this repo focusing on math/Chinese/English/physics; if you want to start with smaller, simpler data (its description cites upstream as "MIT," whereas this repo's license is CC BY-NC 4.0—verify the derivative license before use)
- **haojing8312/cn-k12-math-knowledge-graph** — more focused choice if you only want a Grade 1–9 Chinese math prerequisite graph with 3D navigation
- **os-taxonomy (open K–12 curriculum graph)** — look here instead of this China-focused dataset if international curricula and English content are required
- **Your own dataset + `validate.py` pattern** — if you want licensing/commercial use fully under your control: draw inspiration from this repo's topology validation rules and produce your own content
- **Commercial curriculum services like Khan Academy / EdGraph** — for teams prioritizing ready APIs and teacher-vetted content who don't want to verify this repo's AI-generated data

## Verdict summary
- ✅ **Use:** You're looking for knowledge graph/prerequisite data for Chinese K–12 content; you have a zero-budget technical team ready to do its own QA on JSON data; you're building non-commercial research, a prototype, an educational tool, or an LLM RAG context; and you want a transparent source with dated releases and validation scripts.
- ❌ **Skip:** You're considering commercial use like a paid app/course (CC BY-NC 4.0, separate permission required); you plan to take a teacher-approved, ready-made question bank straight to production; you want ready-made Turkish/English curricula; you expect ready web/diagnostic app code (moved to a private repo); or you're looking for a low-star, lesser-known project—this one has 11K stars and high community interest.
