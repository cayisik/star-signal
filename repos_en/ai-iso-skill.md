# ai-iso-skill (iso-figure) — A lightweight skill that makes Claude draw "pressable" isometric figures in a single HTML file

**Repo:** https://github.com/MrBongoC/ai-iso-skill · **Language:** None — content is Markdown, examples are HTML/SVG · **License:** MIT

## What does it do?
A skill (capability file) built for Claude Code and Claude.ai. Once installed, you ask for something like "Fig 4, a desk synthesizer"; Claude generates a single HTML file: a fine-line (hairline) isometric technical drawing framed in a "Fig N" plate. The difference is that the object's parts actually work — pressing a key prints text to the screen, the calculator computes, and the synth plays notes. No libraries, canvas, or 3D engine; pure SVG.

**Repository layout.** Of 10 files in the [inspected Git tree](https://github.com/MrBongoC/ai-iso-skill/tree/44b4da7714148eef547cc1b102e433472dfe3531), 3 sit at the root. Leading directories by file count include `.claude-plugin/` (2), `docs/` (2) and `examples/` (2). The most frequent extensions under `.claude-plugin/` account for 2 `.json` files.

## Use cases
- Interactive hero visuals for blogs, docs, and landing pages
- Interactive figures and diagrams explaining a product or service
- "Playable" desk objects: calculator, timer, light switch
- Easy sharing thanks to a single HTML file + offline operation (GitHub Pages, email attachment)
- Shared use as a plugin across Claude Code teams

## Pros
- Zero dependencies: ~15 lines of projection code + pure SVG; the file runs on double-click from disk
- Strong attention to quality details: accessibility (role, tabindex, aria-label), keyboard support, prefers-reduced-motion, dark/light theme, a "verify in browser" step, and a ban on using brand logos
- Clear philosophy: it states "animation alone is decoration" and requires interaction that produces output when pressed — this is what truly sets the illustrations apart
- Two working examples (desk synth, pocket calculator) back up the claim
- Simple installation: 2-command plugin (marketplace add + install) or folder copy; a single `.skill` file for Claude.ai
- MIT license: free to use, including commercially

## Cons
- Very new, one-off repo: 4 commits, all on Oct 4, 2026; not a single line changed since, single author — no signal of a maintenance or contribution pipeline
- Strict visual language: monochrome hairline technical drawing; doesn't appeal to those wanting colorful, atmospheric, or stylish illustrations
- Narrow scope: static objects without pressable parts are rejected upfront (the skill picks another object)
- Quality depends on the model: a skill is a prompt instruction; output degrades on weaker models with no guarantees
- Competitive pressure: there are far more popular and active alternatives in the same style (below); this repo may fall behind them
- No CONTRIBUTING, changelog, or tests; with 0 open issues, maintenance responsiveness can't be observed either

## Repo health
- **Data as of 2026-12-22:** Stars: **410** · Forks: **28** · Open issues/PRs: **0** · Last commit: **2026-10-04** · Latest release: **v1.0.0** (2026-10-04) · Last push: 2026-10-04 · Archived: no
- Assessment (2026-12-22): **maintained** — no commits for 79 days since the one-off v1.0.0 release (2026-10-04); no open issues/PRs.

**Development history.** The [4 commits examined on the default branch](https://github.com/MrBongoC/ai-iso-skill/commits/44b4da7714148eef547cc1b102e433472dfe3531/) fall on a single date, 2026-10-04. Of these, 0 have multiple parents. Initial upload fixes are a weak predictor of future response times.

## Best practices
- **Scenario:** Hero visual / demo object → **How to use:** Specify the interaction clearly in the prompt: use the object + part + output pattern like "iso figure of a kitchen timer with minute buttons and a display that counts down".
- **Scenario:** Brand adaptation → **How to use:** The skill forbids its own logo; ask for your own glyph and colors — the output already supports dark/light themes via CSS custom properties.
- **Scenario:** Using in Claude.ai → **How to use:** Download `iso-figure.skill` from the latest release and upload it to skill settings; in Claude Code, `/plugin marketplace add MrBongoC/ai-iso-skill` + `/plugin install iso-figure@ai-iso-skill` is enough.
- **Scenario:** Output verification → **How to use:** Open the file in a browser, press elements with both keyboard and mouse, test with system reduced-motion enabled; don't let the skill skip its "verify in headless browser" step.
- **Scenario:** Non-Claude tools → **How to use:** Since `skills/iso-figure/SKILL.md` is pure Markdown, it can be copied into Cursor/Codex as a rules file (official support is Claude-only; others are community practice).

**Worked example.** Trace common axes and spacing in the calculator example. Keep new details in the same projection. Check thin lines and grayscale separation in print preview.

Related source — [examples/pocket-calculator.html](https://github.com/MrBongoC/ai-iso-skill/blob/44b4da7714148eef547cc1b102e433472dfe3531/examples/pocket-calculator.html).

## Alternatives
- **wheresryan22/anatomy** — the heavy-duty, active version of the same "Fig N hairline" style; if you want WebGL shaders, 3D, documentation explainers, and real maintenance (the most popular in this style; previously analyzed separately: `repos/anatomy.md`)
- **mehh/isometric-objects (gist)** — a free single-file skill in the same style; works in Claude Code, Cursor, and Codex, supporting seamless loops and mp4 recording
- **0xDarkMatter/claude-mods → isometric-ops** — if you need game assets, tilemaps, pixel art, or a Blender pipeline
- **Direct use without a skill** — for a one-off small illustration, asking Claude to "draw an isometric SVG" can be enough; no setup needed, though consistency will be lower

## Verdict summary
- ✅ **Use:** If you want an interactive, clean technical illustration shareable as a single HTML file; and you use Claude Code and want setup done in 2 commands.
- ❌ **Skip:** If you're looking for colorful/atmospheric visuals, game assets, or long-term active maintenance; or if you expect official support and guarantees outside Claude — anatomy or isometric-objects is a better fit.
