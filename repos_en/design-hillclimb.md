# design-hillclimb — An agent skill for evaluating UI edits with independent model scores

**Repo:** https://github.com/amElnagdy/design-hillclimb · **Language:** JavaScript · **License:** MIT

## What does it do?
design-hillclimb is an agent skill that improves one interface screen step by step through scores from different AI models. The coding agent cannot score its own work. Three judges see only screenshots and a brief; losing changes are reverted. You can also request a critique without editing files.

Choose three to five criteria before starting and keep them to the end, such as whether a price is clear at first glance. The first screen is scored twice; if one judge gives the same picture 7 and 8, one point is not real improvement. Later, old and new screens appear without labels in mixed order.

A new screen needs two things: most judges must choose it and no score may fall beyond the noise. Losing changes are undone rather than patched repeatedly. After two rounds with nothing kept, work pauses for you.

## Use cases
- Fix attention order on a pricing page.
- Get independent opinions on settings.
- Compare old and new design blindly.
- Audit an interface without changing code.
- Get a first critique in a small team without a designer.
- Turn "make it modern" into a few measurable questions.
- Learn which part of an old screen should stay.

## Pros
- **It reduces conflict of interest:** the coding model cannot judge.
- **It measures unstable scores:** the first screen is assessed twice.
- **Looking good is not enough:** most judges must pick the new version without a meaningful score drop.
- **Reversible** and MIT licensed.
- **Partial rounds are saved:** if one judge fails, other votes remain and only the missing judge is called again.
- **Manual use is possible:** the tool can prepare folders and count answers you collect without an automatic connection.
- **Decisions can be reread:** return to saved scores and words from round three instead of only a screenshot.
- **Boundaries are firm:** the agent cannot fill a judge's seat or silently add a model you did not choose.

## Cons
- **Many calls:** three judges with a baseline and four rounds require 30 assessments.
- **Model taste is not user evidence:** it does not prove sales, errors or ease of learning.
- **Screenshots go to outside models;** hide customer data.
- **Text in an image may influence a judge:** a prompt injection warning waits in PR #1.
- **Keyboard and motion need separate tests;** maintenance stopped December 12.
- **Three models may share habits:** different companies can still reward common cards, spacing and large headings.
- **One screen is not a product:** a better payment score may damage consistency with the prior step. Review the flow separately.
- **A target score may mislead:** reaching nine can encourage hiding dense information users truly need.
- **Sample data affects results:** a page with short names may fail with real names and errors. Judges see only what you show.

## Repo health
- **Data as of 2026-12-30:** Stars: **267** · Forks: **22** · Open issues/PRs: **1** · Last commit: [2026-12-12](https://github.com/amElnagdy/design-hillclimb/commit/b339976333ea47fb85fc8483bb823443a765912c) · Latest release: none · Last push: 2026-12-12 · Archived: no · [GitHub](https://github.com/amElnagdy/design-hillclimb)
- Assessment (2026-12-30): **quiet** — opened on December 12, 2026 and last changed the same day. The documentation was reviewed; no judge round was run.

## Best practices
- **Scenario:** Low budget → **How to use:** Ask for "report only" first and fix one problem all three judges found.
- **Scenario:** Fair comparison → **How to use:** Use the same fake data, language, window and error state each round.
- **Scenario:** Final decision → **How to use:** Try the winning screen with at least five real users and only a keyboard.
- **Scenario:** Writing criteria → **How to use:** Ask whether a new user can find monthly price in five seconds, not only whether it looks nice. Use at most five and do not add midway.
- **Scenario:** Preparing images → **How to use:** Replace real names with invented ones of similar length. Include full, error and small-screen states.
- **Scenario:** Choosing judges → **How to use:** Use three makers and record model versions. Check that the coding model is not a judge under another name.
- **Scenario:** Budget → **How to use:** Count about 30 calls for four rounds and the start. Repair shared issues from a first report before beginning a climb.
- **Scenario:** Going back → **How to use:** Make separate commits. Keep a better menu while undoing only a worse color choice.
- **Scenario:** Finishing → **How to use:** Test keyboard, zoom, long text and a real task. Prefer the old screen if model scores rise but people become slower.

## Alternatives
- **impeccable** — If you want an agent to find known design faults with fewer calls.
- **axe-core** — If you want repeatable accessibility checks.
- **User testing** — If you need to learn whether the design really works.
- **UserTesting** — If you want spoken feedback from real people instead of models.
- **Percy** — If you need unexpected visual changes between versions rather than taste scores.

## Verdict summary
- ✅ **Use:** If you will improve one important screen with model critiques and a fixed budget.
- ❌ **Skip:** If the screen is private, real user evidence is needed, or thirty model calls cost too much.
