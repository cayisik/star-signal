# skills (emilkowalski) — 19 skills that teach agents animation and UI taste as rules

**Repo:** https://github.com/emilkowalski/skills · **Language:** Markdown (SKILL.md instructions + reference files) · **License:** MIT

## What does it do?
A skill collection that transfers Emil Kowalski's (formerly Vercel and Linear; creator of Sonner and Vaul) design engineering taste to agents. It runs no code at runtime: each skill is a Markdown instruction set that guides the agent to make animation and UI decisions in a specific order with measured values. `animate` handles "add animation", `review-animations`/`improve-animations` handle "audit existing motion", and `remove-animations` handles "strip unnecessary motion"—all anchored to the same taste bar (`ease-out`, under 300 ms, only `transform`/`opacity`, `prefers-reduced-motion`). Installs into harnesses like Claude Code, Cursor, and Codex via `npx skills@latest add emilkowalski/skills`.

## Use cases
- Having agents write animations, transitions, and micro-interactions from scratch (`animate`, `choreograph`, `gestures`)
- Auditing motion in an existing codebase and generating a prioritized fix plan (`review-animations`, `improve-animations`)
- Simplifying an over-animated product; deciding where motion should actually be added (`remove-animations`, `find-animation-opportunities`)
- Bringing mobile web closer to an "installed app" feel (`mobile-native`), plus Expo/React Native and Swift (`animate-expo`, `write-swift`)
- Translating Apple's fluid motion and UI principles to the web (`apple-design`)
- Choosing libraries (`pick-ui-library`), trying UI variants (`prototype`), troubleshooting Sonner toasts (`ask-sonner`)
- Turning design corrections made during a session into permanent rules/lints (`learn-taste`)

## Pros
- **Concrete, auditable rules:** Not "make it nice", but `ease-out` on entrances, 150–250 ms for UI with a 300 ms ceiling, `scale(0.95)` + opacity instead of `scale(0)`, `transform-origin` anchored to the trigger for popovers, 30–80 ms stagger, `@media (hover: hover)` for `hover`. Each rule closes an entire class of bugs.
- **Full lifecycle and role separation:** discovery (`find-animation-opportunities`) → build (`animate`) → coordination (`choreograph`) → audit (`review-animations`) → planning (`improve-animations`) → removal (`remove-animations`). Each skill is scoped to "one job", keeping the agent from drifting into the wrong task.
- **Hand-off-ready audit output:** `improve-animations` produces a prioritized `AUDIT.md` and self-contained plans that another agent or a cheaper model can execute solo; `review-animations` enforces 10 non-negotiable standards + a mandatory Before/After table.
- **Compounding effect:** `learn-taste` writes each correction as a "rule + rationale" into `DESIGN.md` (or a project skill/lint), so the next session doesn't repeat the same mistake. Rather than a one-off package install, it grows a project-specific taste layer.
- **Agent-agnostic and lightweight:** pure Markdown, MIT, zero runtime dependencies; easy to fork, copy a single SKILL.md into a project, or adapt with your own values. 3.4 million installs on skills.sh and 56k stars are a strong adoption signal.
- **Platform coverage:** web (React/Motion/CSS), Expo/React Native, mobile web, and Swift are tied to the same taste bar, creating a single "UI quality vocabulary" across the team.

## Cons
- **One person's taste, absolute rules:** Hard lines like "no animation on keyboard shortcuts" or "any UI animation over 300 ms is a bug" may clash with brand/HIG guidelines or your product's character. There is no configuration, threshold tuning, or "disable this rule" mechanism—adapting it is on you.
- **No releases:** no tags, releases, or changelog; installation pulls from `main`. Behavior can change every time `npx skills add` runs; pinning to a commit SHA or vendoring the files is essential in production.
- **Single-maintainer bus factor:** 64 of 66 commits are by the author, with 3 contributors; no CI, tests, or release discipline. 66 commits against 56k stars shows interest far outstrips maintenance capacity.
- **Context cost and overlap:** `write-swift` is 42 KB, `emil-design-eng` is 27 KB, `apple-design` is 23 KB. Loading 2–3 large skills in one session eats a significant share of the context window; trigger descriptions across the 19 skills are broad and close to one another, so the agent may pick the wrong skill.
- **Adoption, not proof:** 3.4 million "installs" is a download count; there are no independent measurements, benchmarks, or controlled comparisons. The README's "agents don't have great taste" framing is marketing copy; output quality still requires human review.
- **Scope and doc drift:** `write-swift` is not listed in the README (19 skills exist, 18 are documented); 4 skills (`review-animations`, `pick-ui-library`, `prototype`, `learn-taste`) are manual-invocation only, making them hard for the agent to discover on its own. Content is written in English with web/React assumptions; Android/Flutter are out of scope.

## Repo health
- **Live (2026-12-03):** Stars: **62,308** · Forks: **3,738** · Open issues/PRs: **4** · Last push: 2026-12-02 · Latest release: none
- Last commit: **12 November 2026** (today, 14:22 UTC) · Stars: **56,332** · Open issues: **1** (+1 spam) · Latest release: **none** (no tags/releases)
- Created on 16 March 2026: 66 commits in 8 months, 3 contributors, 3,292 forks, 3.4 million skills.sh installs; 19 skills and supporting files.
- Assessment: **very active, yet single-maintainer and unversioned** — treat it like a live experiment; pin to a commit SHA in production and track changes via your own diff.

## Best practices
- **Scenario:** New animation/transition → make decisions in order with `animate` (should it animate → purpose → which property → which curve/duration → interruption → exit); check `emil-design-eng` for values; audit the resulting diff with `review-animations`. Explicitly request this sequence instead of just saying "add animation".
- **Scenario:** Improving an existing app → run `improve-animations` to get `AUDIT.md` + plans; have the plans executed one by one (by a cheaper model if needed), gating each plan with `review-animations`. Do not run plans concurrently or you'll get conflicting diffs.
- **Scenario:** Bloated/cluttered motion → strip first with `remove-animations`, then add only what genuinely adds value with `find-animation-opportunities`. Order matters: adding first causes bloat to creep back.
- **Scenario:** Recurring corrections → run `learn-taste` at the end of the session; write every fix as a class-level "rule + rationale" to `DESIGN.md`, and convert what can be caught in code into lint/token rules. This prevents repeating the same mistake next session.
- **Scenario:** Platform-specific work → load `mobile-native` for mobile web, `animate-expo` for Expo/RN, `write-swift` for Swift; `gestures` for dragging/sheets, `choreograph` for multi-element entrances. Don't mix `animate` and `animate-expo` on web animations.
- **Scenario:** Libraries/prototyping → `pick-ui-library` (have it check `package.json` first), `prototype` to explore three distinct directions, `ask-sonner` for Sonner issues. Instead of pulling `npx skills add` every time, lock down installation via a fork + commit SHA + in-repo `skills/` copy.

## Alternatives
- **anthropics/skills** — official document/artifact and general agent skills; no design-motion taste or audit bar.
- **mattpocock/skills** — engineering workflow (grilling, TDD, review, PR); process rather than UI craft.
- **Vercel web-interface-guidelines** — checklist for a11y/UX; no animation craft, Before/After audit, or taste layer.
- **animations.dev** — the same author's course for humans; deeper, but not packaged as agent instructions, paid, and not usable in-session.
- **Motion docs / Apple HIG** — primary reference and rationale; not an agent-facing layer for "when not to animate" and audit discipline.
- **Your own DESIGN.md + project skill** — full alignment with brand and team taste, full control; curation, maintenance, and auditing fall on you.

## Verdict summary
- ✅ **Use:** If you want to systematically raise animation and UI quality in a Web/React/Expo/Swift product, enforce "taste" rules on your agent, and standardize motion reviews—and since it's MIT, you can fork it to tune your own thresholds or copy a single SKILL.md into your project.
- ❌ **Skip:** On out-of-scope platforms like Android/Flutter; if you don't want absolute values that conflict with strict brand/HIG rules; if you expect a versioned, tested dependency with an SLA; or if you expect a "quality guarantee" from loading all 19 skills at once in a tight context window.
